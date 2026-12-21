# Switch on Google Forms for Teacher’s Pet (site owner, once)

Teachers make Google Forms straight from the site. They press **Make the Google Form**, sign in with Google once, and the form lands in their Drive. They don’t set anything up themselves.

For that to work, Google needs to know about the site once. The owner of the site (not each teacher) does these steps one time. It takes about 15 minutes and it’s free.

## What Teacher’s Pet asks Google for

Only one permission: **`drive.file`**, which Google describes as “See, edit, create, and delete only the specific Google Drive files you use with this app.” It can’t see anything else in a teacher’s Drive. Google counts it as a non-sensitive permission, so the app doesn’t need Google’s app review to be used by everyone.

## Steps

### 1. Make a Google Cloud project
1. Go to **console.cloud.google.com** and sign in with the Google account that should own Teacher’s Pet (your personal Gmail is fine).
2. If it asks, agree to the terms. You don’t need to add billing.
3. Click the project picker at the top, then **New project**. Name it **Teacher’s Pet** and click **Create**. Make sure it’s the selected project afterward.

### 2. Turn on the two APIs
1. In the search bar at the top, type **Google Forms API**, open it, and click **Enable**.
2. Do the same for **Google Drive API**. (The Google Sheets puzzles need it, and Line golf briefly puts its pictures in the teacher’s Drive so the form can copy them.)

### 3. Set up the sign-in screen
1. In the search bar, type **Google Auth Platform** and open it. Click **Get started**.
2. **App information:** App name **Teacher’s Pet**, and your email as the support email. Click **Next**.
3. **Audience:** pick **External**. Click **Next**.
4. **Contact information:** your email. Click **Next**, check the box to agree, and click **Create**.

### 4. Add the one permission
1. In Google Auth Platform, click **Data access** on the left, then **Add or remove scopes**.
2. In the filter box, type `drive.file`, check **…/auth/drive.file**, and click **Update**.
3. Click **Save** at the bottom.

### 5. Make the client ID
1. Click **Clients** on the left, then **Create client**.
2. **Application type:** Web application. **Name:** Teacher’s Pet site.
3. Under **Authorized JavaScript origins**, click **Add URI** and enter exactly:
   `https://sliggz311.github.io`
   (No slash at the end, and no `/math-puzzles`.) If Teacher’s Pet later moves to its own domain, add that address here too.
4. Leave **Authorized redirect URIs** empty and click **Create**.
5. Copy the **Client ID**. It ends in `.apps.googleusercontent.com`. You don’t need the client secret, and you shouldn’t share it.

### 6. Fill in the app's web pages (Branding)
Google won't let an External app be published until the Branding page has the app's home page, privacy policy and terms. In Google Auth Platform, click **Branding** and fill in:

- **Application home page:** `https://sliggz311.github.io/math-puzzles/`
- **Application privacy policy link:** `https://sliggz311.github.io/math-puzzles/privacy.html`
- **Application terms of service link:** `https://sliggz311.github.io/math-puzzles/terms.html`
- **Authorized domains:** click **Add domain** and enter `sliggz311.github.io`

Leave the logo empty for now (a logo starts Google's brand review). Click **Save**.

### 7. Open it to everyone
1. Click **Audience** on the left.
2. Under **Publishing status**, click **Publish app**, then **Confirm**. The status should say **In production**.

   Until you do this, only accounts you list as test users can sign in.

### 8. Put the client ID in Teacher’s Pet
Send the client ID to Claude, or paste it into `index.html` between the quotes on this line:

```js
const GOOGLE_CLIENT_ID = '';
```

The client ID isn’t a secret. It’s meant to be in the page.

## What teachers see

The first time a teacher presses **Make the Google Form**, a Google window asks them to pick an account and allow Teacher’s Pet to make files in their Drive. Until the app is brand-verified, that window shows the site’s address (sliggz311.github.io) instead of the name and logo. That’s normal, and the app still works for everyone.

To show the Teacher’s Pet name and logo there, the site needs its own domain with a home page and a privacy policy. Then you submit for brand verification under **Google Auth Platform → Branding**. That review usually takes a few minutes to a few days.

## Good to know

- Forms the site makes belong to the teacher who made them, in their own Drive.
- School accounts: some districts block outside apps from Google sign-in. If a teacher’s school account is refused, they can use a personal Gmail, or ask their district to allow the app.
- The offline download and the Google Apps Script copy of Teacher’s Pet can’t make forms, because Google only allows sign-in from the address in step 5. They show a note pointing teachers to the main site.
