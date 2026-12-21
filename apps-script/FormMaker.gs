/**
 * Teacher's Pet Form Maker.
 *
 * Turns a Teacher's Pet worksheet into a Google Form in your own Google Drive.
 * Teacher's Pet sends the worksheet here when you click "Make the Google Form".
 * Styles:
 *   quiz  - multiple choice, graded by Google Forms, with the work shown after a wrong answer
 *   games - escape room, code lock, riddle decoder, path maze, detective mystery and line golf.
 *           One page per step. A right answer (or the right lock combination) leads on; a wrong
 *           answer goes to a "try again" page that leads back. Teacher's Pet writes the pages' text.
 *
 * This is a separate Apps Script project from the one that serves Teacher's Pet.
 * Setup steps: see apps-script/FORMS-SETUP.md in the repository.
 */

const MAX_QUESTIONS = 100;
const VERSION = '2026-12-21'; // games (Teacher's Pet sends data.game)

/** Opening the Form Maker's address shows that it works, and the address to paste into Teacher's Pet. */
function doGet() {
  const url = ScriptApp.getService().getUrl();
  return page_('Form Maker is ready',
    '<p>Copy this address and paste it into Teacher’s Pet, under <b>Google Form</b>:</p>' +
    '<p><input readonly value="' + esc_(url) + '" style="width:100%;font:16px monospace;padding:8px" onclick="this.select()"></p>');
}

/** Teacher's Pet posts the worksheet here as JSON in the "data" field. */
function doPost(e) {
  let data;
  try {
    data = JSON.parse(String((e && e.parameter && e.parameter.data) || ''));
  } catch (err) {
    return page_('Something went wrong', '<p>The worksheet didn’t come through. Go back to Teacher’s Pet and try again.</p>');
  }
  try {
    const form = build_(data);
    const id = form.getId();
    return page_('Your Google Form is ready',
      '<p><b>' + esc_(form.getTitle()) + '</b></p>' +
      '<p><a class="b" target="_blank" href="' + esc_(form.getEditUrl()) + '">Open the form</a> to check it or change anything. It’s in your Google Drive.</p>' +
      '<p>Student link (give this to the class):</p>' +
      '<p><input readonly value="' + esc_(form.getPublishedUrl()) + '" onclick="this.select()"></p>' +
      '<p>“Make a copy” link (for sharing the form with other teachers, for example on Teachers Pay Teachers):</p>' +
      '<p><input readonly value="https://docs.google.com/forms/d/' + esc_(id) + '/copy" onclick="this.select()"></p>' +
      '<p class="n">For the copy link to work for other people, open the form, click the three dots (⋮), choose <b>Add collaborators</b>, and set General access to <b>Anyone with the link</b>.</p>');
  } catch (err) {
    return page_('The form couldn’t be made', '<p>' + esc_(String(err && err.message || err)) + '</p><p>Go back to Teacher’s Pet and try again.</p>');
  }
}

function build_(d) {
  if (d.game && Array.isArray(d.game.steps) && d.game.steps.length) return buildGame_(d);
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, MAX_QUESTIONS).filter(it => it && it.q && Array.isArray(it.choices) && it.choices.length);
  if (!items.length) throw new Error('This worksheet has no questions.');
  const escape = d.mode === 'escape';
  const form = FormApp.create(txt_(d.title, 200) || 'Teacher’s Pet worksheet');
  form.setDescription(txt_(d.description, 2000));
  form.setProgressBar(true);
  if (!escape) form.setIsQuiz(true);
  form.setConfirmationMessage(escape ? 'You made it out! Great work.' : 'Thanks! Your answers are in.');
  if (d.askName !== false) form.addTextItem().setTitle('Your name').setRequired(true);

  if (escape) {
    // Pages: Q1, R1, Q2, R2, ..., Done. A right answer goes to the next question; a wrong one to its "try again" page.
    const qPages = [], rPages = [], mcs = [];
    items.forEach((it, i) => {
      qPages.push(form.addPageBreakItem().setTitle('Lock ' + (i + 1) + ' of ' + items.length));
      mcs.push(form.addMultipleChoiceItem());
      rPages.push(form.addPageBreakItem().setTitle('Not quite!')
        .setHelpText('That answer doesn’t open the lock. Click Next, then check your work and try again.'));
    });
    const done = form.addPageBreakItem().setTitle('You escaped!').setHelpText('Every lock is open. Click Submit to finish.');
    items.forEach((it, i) => {
      const mc = mcs[i], next = i + 1 < items.length ? qPages[i + 1] : done;
      const choices = uniq_(it.choices);
      const right = uniq_([it.choices[it.correct] || it.choices[0]])[0];
      mc.setTitle(title_(it, i)).setRequired(true);
      if (it.help) mc.setHelpText(txt_(it.help, 2000));
      mc.setChoices(choices.map(c => mc.createChoice(c, c === right ? next : rPages[i])));
      rPages[i].setGoToPage(qPages[i]);
    });
  } else {
    items.forEach((it, i) => {
      const mc = form.addMultipleChoiceItem();
      const choices = uniq_(it.choices);
      const right = uniq_([it.choices[it.correct] || it.choices[0]])[0];
      mc.setTitle(title_(it, i)).setRequired(true).setPoints(1);
      if (it.help) mc.setHelpText(txt_(it.help, 2000));
      mc.setChoices(choices.map(c => mc.createChoice(c, c === right)));
      if (d.showWork !== false) {
        mc.setFeedbackForCorrect(FormApp.createFeedback().setText('Correct!').build());
        mc.setFeedbackForIncorrect(FormApp.createFeedback().setText(txt_('The answer is ' + right + '.' + (it.work ? '\n\n' + it.work : ''), 4000)).build());
      }
    });
  }
  // Since mid-2026, forms made by code start unpublished; publish so students can open the link.
  try { if (form.setPublished) form.setPublished(true); } catch (err) {}
  return form;
}

function buildGame_(d) {
  const g = d.game, steps = g.steps.slice(0, MAX_QUESTIONS);
  const form = FormApp.create(txt_(d.title, 200) || 'Teacher’s Pet game');
  form.setDescription(txt_(d.description, 2000));
  form.setProgressBar(true);
  form.setConfirmationMessage('Great work!');
  if (d.askName !== false) form.addTextItem().setTitle('Your name').setRequired(true);

  // Pages go in order: step 1, its "try again" pages, step 2, ... then the finish page.
  const made = steps.map(st => {
    const gate = st.gate || {}, page = form.addPageBreakItem().setTitle(txt_(st.title, 200) || ' ');
    if (st.text) page.setHelpText(txt_(st.text, 4000));
    if (st.img) image_(form, st.img);
    const mcs = (st.qs || []).map((q, k) => {
      const mc = form.addMultipleChoiceItem().setTitle(txt_(q.q, 1000)).setRequired(gate.type === 'choice' && gate.q === k);
      if (q.help) mc.setHelpText(txt_(q.help, 2000));
      return mc;
    });
    if (gate.type === 'code') {
      const pattern = '^\\s*' + String(gate.answer).replace(/\D/g, '').split('').join('\\s*') + '\\s*$';
      form.addTextItem().setTitle(txt_(gate.prompt, 300) || 'Combination').setRequired(true)
        .setValidation(FormApp.createTextValidation().setHelpText(txt_(gate.fail, 300) || 'Try again.').requireTextMatchesPattern(pattern).build());
    }
    const wrongs = [];
    if (gate.type === 'choice') {
      const shared = {};
      (gate.wrong || []).forEach((w, k) => {
        if (!w || k === gate.correct) return;
        const key = w.img ? 'img' + k : (w.title || '') + '|' + (w.text || '');
        if (!shared[key]) {
          shared[key] = form.addPageBreakItem().setTitle(txt_(w.title, 200) || 'Not quite!').setHelpText(txt_(w.text, 4000));
          if (w.img) image_(form, w.img);
        }
        wrongs[k] = shared[key];
      });
    }
    return { page, mcs, wrongs, gate };
  });
  const end = form.addPageBreakItem().setTitle(txt_(g.endTitle, 200) || 'All done!').setHelpText(txt_(g.endText, 4000));

  steps.forEach((st, i) => {
    const m = made[i], next = i + 1 < steps.length ? made[i + 1].page : end;
    m.mcs.forEach((mc, k) => {
      const q = st.qs[k], nav = m.gate.type === 'choice' && m.gate.q === k, seen = {}, list = [];
      (q.choices || []).forEach((c, j) => {
        c = txt_(c, 500).replace(/\n+/g, '; ');
        if (!c || seen[c]) return; // Forms refuses two choices with the same text
        seen[c] = 1;
        list.push(nav ? mc.createChoice(c, j === m.gate.correct ? next : (m.wrongs[j] || m.page)) : mc.createChoice(c));
      });
      mc.setChoices(list);
    });
    m.wrongs.forEach(w => { if (w) w.setGoToPage(m.page); });
  });
  try { if (form.setPublished) form.setPublished(true); } catch (err) {}
  return form;
}
function image_(form, b64) {
  try {
    const blob = Utilities.newBlob(Utilities.base64Decode(String(b64)), 'image/png', 'picture.png');
    const it = form.addImageItem().setImage(blob);
    try { it.setWidth(400); } catch (err) {}
  } catch (err) {} // a picture that won't load shouldn't stop the form
}

const title_ = (it, i) => txt_((i + 1) + '. ' + it.q, 1000);
function txt_(s, max) { s = String(s == null ? '' : s).replace(/\r/g, '').trim(); return s.length > max ? s.slice(0, max - 1) + '…' : s; }
/* Google Forms refuses two choices with the same text. */
function uniq_(list) { const seen = {}, out = []; list.forEach(c => { c = txt_(c, 500).replace(/\n+/g, '; '); if (c && !seen[c]) { seen[c] = 1; out.push(c); } }); return out; }
function esc_(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function page_(heading, body) {
  return HtmlService.createHtmlOutput('<!DOCTYPE html><html><head><base target="_top"><style>' +
    'body{font:17px/1.5 system-ui,Arial,sans-serif;max-width:640px;margin:32px auto;padding:0 18px;color:#1a1a1a}' +
    'h1{font-size:26px;margin:0 0 14px}input{width:100%;box-sizing:border-box;font:15px monospace;padding:8px;border:2px solid #1a1a1a;border-radius:8px}' +
    '.b{display:inline-block;background:#1a1a1a;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:700}.n{color:#555;font-size:15px}' +
    '</style></head><body><h1>' + esc_(heading) + '</h1>' + body + '</body></html>')
    .setTitle('Teacher’s Pet Form Maker')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Run this once from the editor (Run button) to give permission and make a small sample form. */
function test() {
  const form = build_({ title: 'Teacher’s Pet Form Maker test', description: 'You can delete this form.', mode: 'quiz',
    items: [{ q: 'What is 2 + 3?', choices: ['4', '5', '6', '7'], correct: 1, work: '2 + 3 = 5' }] });
  Logger.log('It works. Test form: ' + form.getEditUrl());
}
