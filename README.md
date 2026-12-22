# Teacher’s Pet

Teacher’s Pet is a homework and puzzle generator for middle and high school math: Grade 6 Math, Math 7, PreAlgebra, Algebra 1, Geometry, Algebra 2, AFDA, Precalculus, AP Statistics, and AP Calculus AB. Units follow Fairfax County Public Schools, the Catholic Diocese of Arlington, or the Virginia 2023 Math Standards of Learning.

**Live site:** https://sliggz311.github.io/math-puzzles/

## What it does

- Builds worksheets from curriculum units, with answer keys, up to four versions (A–D), and PDF export.
- Turns any worksheet into a Google Form: a graded multiple-choice quiz, or a self-checking escape room, code lock, riddle decoder, path maze, detective mystery or line golf game, made right in the teacher’s Google Drive after a Google sign-in. Site owner’s one-time setup: [docs/google-forms-setup.md](docs/google-forms-setup.md).
- Turns any worksheet into a Google Sheets puzzle: students type or pick answers, and the score shows at the top. In Mystery picture, each right answer colors in a bunch of cells until a pixel picture appears; in Code lock, right answers open the locks on a treasure chest; Riddle decoder, Escape room, Detective mystery, Coordinate art and Picture portrait have pictures of their own. Made in the teacher’s Google Drive, or downloaded as an .xlsx. It uses plain formulas, no scripts.
- Turns Memory match into a drag-and-drop Google Slides deck, and Escape room can also download as a click-through Google Slides version, from the Google link option in Make a puzzle. They download as a .pptx that Google Slides opens, with no sign-in or setup.
- Turns any worksheet into a student puzzle link: mystery picture, code lock, riddle decoder, path maze, picture portrait, or coordinate art. Difficulty and the units to cover can be picked right in Make a puzzle; they are the same settings as the worksheet’s.
- Makes a hand-drawn paper version of every puzzle, for classrooms where student devices can’t open the links. Pick **On paper** in Make a puzzle; each one comes with an answer key. Battleship is a partner game, Memory match is cut-out cards, and Tug-of-war has a rope board and a judge’s sheet.
- When a student misses a question, it shows the correct answer with the work, then gives a fresh question of the same type.
- Students can use their own photo as the hidden picture. Photos are processed in the student's browser and are never uploaded.

## How it's hosted

The whole app is one file, `index.html`, served by GitHub Pages from the `main` branch. Every change pushed to `main` updates the live site within a minute or two. Student links already sent keep working after updates.

Not affiliated with or endorsed by any school district or the Virginia Department of Education.

## Running it from Google (for school laptops)

Many school laptops block `github.io`. The `apps-script` folder has a small Google Apps Script that serves the same page from a `script.google.com` address in the teacher’s own Google account, and it picks up updates from this repository on its own. Setup steps: [apps-script/SETUP.md](apps-script/SETUP.md).
