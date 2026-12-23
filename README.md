# German first steps: grades 1 and 2, offline

An installable web app (PWA). After one online visit it works fully in flight mode, also after a restart.
Bo the badger, the yellow look and all of v3's grade 1 are kept; grade 2 is new.

## Play it
- **Android (Chrome):** open the web address → menu ⋮ → **Install app** (or *Add to Home screen*) → open it from the icon →
  tab **My work** must say **✅ Ready offline**. Then flight mode is fine.
- **Laptop (Chrome or Edge):** open the web address → install icon in the address bar → same check under **My work**.
- **iPhone (later):** Safari → Share → **Add to Home Screen**. iOS may clear web-app data that is unused for weeks: keep backups.
- **Moving between devices:** My work → **Save a backup file**, then **Restore a backup** on the other device.

## Build
```
node tools/strings.js > web/strings.json     # every spoken string (v3's first, same order)
.venv/bin/python tools/tts.py 10             # audio for new strings only (Piper de_DE-thorsten-high, CC0, in voices/)
.venv/bin/python tools/pron.py               # sounds-like lines
.venv/bin/python tools/build.py              # index.html, au.js, pron.js, sw.js, files.json, manifest
tools/pw/run.sh test.mjs                     # offline end-to-end test in the Playwright Docker image
```
Deploy = publish the `web/` folder (GitHub Pages: branch `gh-pages`, made with `git subtree split --prefix web`).

## Files
- `web/data.js`: v3 grade 1 content (unchanged). `web/data2.js`: grade 1 extras, grade 2, noun and verb tables, exam-only texts.
- `web/app.js`: the game (v3 logic + drills, spaced repetition, recording, writing pad, step checks, exams, backup, offline status).
- `v3-ref/`: the original v3 source, kept for reference and for its audio and pronunciation pipeline.
