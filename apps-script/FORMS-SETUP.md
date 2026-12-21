# Make Google Forms from Teacher’s Pet

Teacher’s Pet can turn any worksheet into a Google Form in your own Google Drive. Students take it like any other Google Form, so it works on school laptops that block other sites.

There are seven styles:

- **Quiz (graded).** Every question is multiple choice. Google Forms scores it, and after students submit, they see the right answer and the work for each question they missed.
- **Escape room.** One question per page. A right answer opens the next door and adds a letter of the escape code. A wrong answer sends the student to a “Locked!” page and back to the same question.
- **Code lock.** Four problems per lock, and each answer choice has a number in front of it. The numbers of the right answers make the lock’s combination. Students type it in, and the form only moves on when the combination is right.
- **Riddle decoder.** A riddle is at the top of every page. Each right answer fills in more letters of the punchline.
- **Path maze.** Each room has a problem, and its doors are labeled with answers. The right door leads to the next room, and a wrong door is a dead end that sends the student back.
- **Detective mystery.** Each right answer crosses suspects, places and clues off the case file. At the end, students name who took the class trophy.
- **Line golf.** Nine holes on a coordinate grid, each with a picture. Students pick the line through the ball and the cup, and a miss shows their line going wide. It makes its own linear equation problems.

Every style except the quiz is self-checking. Students can only get past a page with the right answer, so finishing the form means they got everything right. Forms doesn’t score these styles.

To do this, you set up a small helper called the **Form Maker** once. It’s a Google Apps Script that lives in your Google account and builds the forms for you. It takes about 10 minutes.

This is a separate project from the Teacher’s Pet copy in [SETUP.md](SETUP.md). You don’t need that one for forms.

## Which Google account to use

Use the account where you want the forms to live. If your school account isn’t allowed to run Apps Script, use a personal Gmail. Some districts don’t let students open forms from outside the district. If students see “You need permission,” make the forms from your school account instead.

## Steps

### 1. Make the project
1. Go to **script.google.com** and sign in.
2. Click **New project**.
3. Click **Untitled project** at the top and rename it **Teacher’s Pet Form Maker**.

### 2. Paste the code
1. Select everything in `Code.gs` and delete it.
2. Open [`apps-script/FormMaker.gs`](FormMaker.gs) in this repository, click **Raw**, select all, and copy.
3. Paste it into the empty `Code.gs` and press **Ctrl+S** (Cmd+S on a Mac).

### 3. Give it permission (once)
1. Pick **test** in the function menu next to **Debug**, then click **Run**.
2. Click **Review permissions** and choose your account.
3. You’ll see “Google hasn’t verified this app.” That’s normal for a script you made yourself. Click **Advanced**, then **Go to Teacher’s Pet Form Maker (unsafe)**, then **Allow**.
   It asks to “View and manage your forms in Google Drive,” which is how it makes forms. It can’t see your other files.
4. The log at the bottom says **It works. Test form: …**. That test form is in your Drive now, and you can delete it.

### 4. Publish it as a web app
1. Click **Deploy**, then **New deployment**.
2. Click the gear next to **Select type** and choose **Web app**.
3. Fill in:
   - **Description:** Form Maker
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy** and copy the **Web app** URL (it ends in `/exec`).

“Anyone” lets Teacher’s Pet reach the Form Maker without a Google sign-in getting in the way. Keep the address to yourself, the way you would a password: anyone who has it could add forms to your Drive. Students never need it.

### 5. Connect it to Teacher’s Pet
1. Open Teacher’s Pet and make a worksheet.
2. Click **Google Form**, then paste the `/exec` address into **Your Form Maker address**. Teacher’s Pet remembers it on this computer.
3. Pick a style and click **Make the Google Form**.
4. A new tab opens. After about 10 seconds it shows links to open the form and to send it to students.

## Selling or sharing the forms

The Form Maker’s result page also shows a **“Make a copy” link** (it ends in `/copy`). Anyone who opens it gets their own copy of the form in their own Drive, which is how Google Forms products are usually shared on Teachers Pay Teachers.

For the copy link to work for other people, open the form, click the three dots (⋮), choose **Add collaborators**, and set General access to **Anyone with the link**.

## If something goes wrong

- **The new tab asks you to sign in.** In **Deploy → Manage deployments**, check that **Who has access** says **Anyone**.
- **Nothing happens when you click Make the Google Form.** Your browser blocked the new tab. Allow pop-ups for the Teacher’s Pet page.
- **Students can’t open the form.** In the form, open **Settings → Responses** and turn off **Restrict to users in your organization**, or make the form from an account in the students’ district.
- **Some math looks different.** Google Forms can’t show math symbols the way the worksheet does, so Teacher’s Pet writes math as plain text, like `x²`, `3/4`, and `√12`. Open the form and edit any question you’d like to reword.
- **The form only has a name question, or the tab says the worksheet has no questions.** Your Form Maker is older than the game styles. Update it (below).

## Update the Form Maker

The game styles (code lock, riddle decoder, path maze, detective mystery and line golf) need the Form Maker code from December 21, 2026 or later. To update:

1. Open your **Teacher’s Pet Form Maker** project at **script.google.com**.
2. Select everything in `Code.gs`, then paste in the newest [`FormMaker.gs`](FormMaker.gs) (click **Raw**, select all, copy).
3. Press **Ctrl+S** (Cmd+S on a Mac).
4. Click **Deploy → Manage deployments**, click the pencil, set **Version** to **New version**, and click **Deploy**.

Your address stays the same, so there’s nothing to change in Teacher’s Pet. If Google asks for permission again, allow it the same way as in step 3 of setup.
