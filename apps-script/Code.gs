/**
 * Teacher's Pet, served from Google Apps Script.
 *
 * School laptops often block github.io, but they allow script.google.com.
 * This script runs in the teacher's own Google account. Each time someone opens
 * the web app, it serves the newest Teacher's Pet page from GitHub, so updates
 * show up here on their own, with nothing to copy again.
 *
 * Setup steps: see apps-script/SETUP.md in the repository.
 */

// Leave this empty. Only if student links come out wrong, paste your web app
// address here (it ends in /exec), then deploy a new version.
const WEB_APP_URL = '';

// Where the page comes from. The page updates here within CHECK_MINUTES of a change on GitHub.
const SOURCE_URL = 'https://raw.githubusercontent.com/sliggz311/math-puzzles/main/index.html';
const CHECK_MINUTES = 10;

function doGet(e) {
  const page = getPage_();
  if (!page) {
    return HtmlService.createHtmlOutput('<p style="font:18px sans-serif;padding:24px">Teacher’s Pet couldn’t load right now. Wait a minute, then refresh the page.</p>')
      .setTitle('Teacher’s Pet');
  }
  const p = String((e && e.parameter && e.parameter.p) || '');
  const host = {
    url: WEB_APP_URL || ScriptApp.getService().getUrl(),
    p: /^play-[A-Za-z0-9-]{1,2000}$/.test(p) ? p : ''
  };
  const tag = '<script>window.TP_HOST=' + JSON.stringify(host).replace(/</g, '\\u003c') + ';</script>';
  const html = page.replace('<head>', '<head>' + tag);
  return HtmlService.createHtmlOutput(html)
    .setTitle('Teacher’s Pet')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* The page is kept in Google's cache in pieces, since one cache entry holds at most 100 KB. */
const PIECE = 25000;

function getPage_() {
  const cache = CacheService.getScriptCache();
  const fresh = cache.get('tp-fresh');
  const kept = readKept_(cache);
  if (fresh && kept) return kept;
  try {
    const res = UrlFetchApp.fetch(SOURCE_URL, { muteHttpExceptions: true });
    const text = res.getResponseCode() === 200 ? res.getContentText('UTF-8') : '';
    if (text.indexOf('<head>') >= 0) {
      keep_(cache, text);
      return text;
    }
  } catch (err) {}
  return kept; // GitHub didn't answer: use the last copy, if there is one.
}

function readKept_(cache) {
  const info = cache.get('tp-info');
  if (!info) return '';
  const meta = JSON.parse(info), keys = [];
  for (let i = 0; i < meta.n; i++) keys.push('tp-' + meta.id + '-' + i);
  const got = cache.getAll(keys);
  if (keys.some(k => got[k] == null)) return '';
  return keys.map(k => got[k]).join('');
}

function keep_(cache, text) {
  const id = String(Date.now()), pieces = {}, SIX_HOURS = 21600;
  let n = 0;
  for (let i = 0; i < text.length; i += PIECE) pieces['tp-' + id + '-' + n++] = text.slice(i, i + PIECE);
  try {
    cache.putAll(pieces, SIX_HOURS);
    cache.put('tp-info', JSON.stringify({ id: id, n: n }), SIX_HOURS);
    cache.put('tp-fresh', '1', CHECK_MINUTES * 60);
  } catch (err) {}
}

/** Run this once from the editor (Run button) to check that the page loads. */
function test() {
  const page = getPage_();
  Logger.log(page ? 'Teacher’s Pet loaded: ' + page.length + ' characters.' : 'Couldn’t load the page from GitHub.');
}
