# Planly

An interactive digital planner for 2027 that runs in the browser.

- **Today:** week strip, schedule, to-dos, habits, water, mood and energy, focus timer, day note
- **Planner:** day, week and month views, an inbox and a weekly reset
- **2027** at a glance and a **year in pixels** for productivity and mood
- **Habits:** weekly grid, streaks and rest days
- **Journal:** typing, pencil, marker, photos and stickers
- **Goals & vision:** goals with steps by month, and a vision board
- **My life:** flower garden, budget with savings jars and debts, movement, wellbeing and reading

## Open it

Download the files, keep them in one folder and open `index.html`, or put them online with GitHub Pages. There is nothing to install or build.

## Accounts

The planner opens on a log in and sign up page. Accounts work once the owner has followed [SETUP.md](SETUP.md). Each account opens only its own entries and photos, on any device. Until then, the planner opens without an account and entries stay in that browser. They can be added to an account after logging in.

The Claude version is separate and uses the Claude sign-in.

## Files

- `index.html`: the page
- `style.css`: layout and the eight themes
- `art.js`: the artwork and stickers, all drawn in code
- `app.js`: pages, saving and buttons
- `icon.svg`, `icon.png`: the planner icon
- `account.js`: log in, sign up, password reset and saving to an account
- `config.js`: the public values that connect the planner to Firebase
- `firestore.rules`: the rules that keep each account private
- `firebase.js`: the parts of the Firebase library the planner uses, version 13.5.1 (Apache License 2.0)
