# Put Teacher’s Pet on Google (for school laptops)

School laptops often block `github.io`, but they let Google through. These steps put Teacher’s Pet on a `script.google.com` address that lives in your own Google account. It takes about 10 minutes, once.

## How it works

1. You make a small Google Apps Script project and paste in one file, `Code.gs`.
2. When anyone opens your Google link, the script grabs the newest Teacher’s Pet page from GitHub and shows it. Google’s servers do the fetching, so the school filter never sees GitHub.
3. Student puzzle links now start with your Google address, like `https://script.google.com/macros/s/…/exec?p=play-…`.
4. When Teacher’s Pet gets an update, your Google copy picks it up within about 10 minutes. You never paste anything again.

Old `github.io` links keep working everywhere GitHub isn’t blocked.

## Which Google account to use

Use a **personal Gmail account** if you can. School accounts often aren’t allowed to share an app with “Anyone,” and in many districts (FCPS included) students and teachers sit in different Google domains, so “anyone in my school” sharing wouldn’t reach students.

## Steps

### 1. Make the project
1. Go to **script.google.com** and sign in.
2. Click **New project** (top left).
3. Click **Untitled project** at the top and rename it **Teacher’s Pet**.

### 2. Paste the code
1. You’ll see a file called `Code.gs` with a few lines in it. Select all of it and delete it.
2. Open [`apps-script/Code.gs`](Code.gs) from this repository, click **Raw**, select all, copy.
3. Paste it into the empty `Code.gs` and press **Ctrl+S** (Cmd+S on a Mac) to save.

### 3. Give it permission (once)
1. In the toolbar, pick **test** in the function menu (next to **Debug**), then click **Run**.
2. Google asks for permission. Click **Review permissions** and choose your account.
3. You’ll see “Google hasn’t verified this app.” That’s normal for a script you wrote yourself. Click **Advanced**, then **Go to Teacher’s Pet (unsafe)**, then **Allow**.
   The only permission it asks for is “Connect to an external service,” which is how it reads the page from GitHub.
4. The log at the bottom should say **Teacher’s Pet loaded: … characters.**

### 4. Publish it as a web app
1. Click the blue **Deploy** button (top right), then **New deployment**.
2. Click the gear next to **Select type** and choose **Web app**.
3. Fill in:
   - **Description:** Teacher’s Pet
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**, then copy the **Web app** URL (it ends in `/exec`). This is your new Teacher’s Pet address. Bookmark it.

### 5. Try it
1. Open your `/exec` link in a new tab. Teacher’s Pet should appear.
2. Open **Make a puzzle**. The student link should start with your `/exec` address.
3. Copy the student link, open it in a private (incognito) window, and check that the puzzle opens. Incognito acts like a student who isn’t signed in to your account.
4. Best check of all: open the student link on one real student laptop before you give it to the whole class.

## If something goes wrong

- **The student link doesn’t start with your `/exec` address, or it opens an error.** Go back to the script, paste your `/exec` address between the quotes on the line `const WEB_APP_URL = '';`, save, then click **Deploy → Manage deployments**, click the pencil, set **Version** to **New version**, and click **Deploy**. Your address stays the same.
- **Students see a Google sign-in page.** In **Deploy → Manage deployments**, check that **Who has access** says **Anyone** (not “Anyone with Google account”).
- **The page says it couldn’t load.** Wait a minute and refresh. If it keeps happening, open the script and click **Run** on **test** to see the message.
- **Math symbols look plain, or the PDF button fails on a student laptop.** Those pieces load from `cdnjs.cloudflare.com` and `cdn.jsdelivr.net`. If a district blocks those, tell us and we’ll build them in.

## Good to know

- Students’ progress and photos stay in their own browser, the same as before. Nothing is sent to your Google account.
- You only deploy once. Updates to Teacher’s Pet show up at the same address on their own.
- Google’s free limits for scripts like this are far more than a few classes need.
