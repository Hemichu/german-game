# Rules for this project
- Never insert into the grade 1 arrays (P, T, S, W, R, Y): only append. Round ids (s3, w2, r7, p05…) are positions; saved stars depend on them.
- strings.json keeps v3's 615 strings first, in order: audio/N.mp3 is item N.
- Every noun has article and plural; every spoken string has audio (build.py fails otherwise).
- Exam-only texts (EXAM in data2.js) never appear in lessons.
- No accounts, tracking or network calls at runtime. Recordings and writing stay on the device (IndexedDB).
- A new build changes the cache name; progress lives in localStorage/IndexedDB and must survive updates.
- Never show a pronunciation score the app cannot measure. Speaking and free writing are marked by a person with the rubric.
- Run tools/pw/run.sh test.mjs before every deploy; it must print ALL PASSED.
- Original texts only, or public-domain adaptations with the source named (Grimm). Copy nothing from Lola books, shows or modern songs.
