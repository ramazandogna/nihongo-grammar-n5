# Project map

Index of the app for agents. Read this first (see CLAUDE.md §1), open only the files an entry points to, and update the entry after editing. Line numbers are as of 2026-12-22; re-check with grep before relying on one.

## Core, N5, N4

Scope: `src/site.ts`, `src/main.ts`, `src/pages/index.vue`, `src/pages/n5/`, `src/pages/n4/`, `src/pages/n4/13-15/`. Line numbers are as of the current `main`.

### src/site.ts
Purpose: single registry of every page (menu, head, prerender list), menu groups, brand and origin constants.
Used by: `src/pages/index.vue`, `src/lib/dashboard.ts`, `src/lib/page.ts`, `src/lib/i18n.ts` (type `Lang`), `src/lib/sitemap.test.ts`, `vite.config.ts` (`sitePaths`), `src/pages/n3-kelime/index.vue` and `data.ts` (`GROUPS`).
Key parts: `Lang` (L11), `BRAND` (L14), `SITE_ORIGIN` (L19), `SitePage` (L34), `Group` (L53), `MenuGroup` (L55), `GROUPS` (L65), `HOME` (L89), `PAGES` (L104), `sitePaths` (L297).
Data: none.
Notes: pages carry no palette: the look is global (ThemePicker). Route table below.

Routes (from `PAGES` and `HOME`):

| path | title (TR) | group | hidden |
|---|---|---|---|
| / | reinihongo | (home) | - |
| /is-sinavi/ | Sınav Uygulamaları | phrases | yes |
| /chukyu1/ | 中級I 期末試験 | phrases | yes |
| /n5/ | N5 Gramer | grammar | no |
| /n4/ | N4 Gramer | grammar | no |
| /n4/13-15/ | N4 – Gramer 13-15 | grammar | yes |
| /blue-book/ | N3 Blue Book | grammar | no |
| /n3-kelime/ | Temel Kelime Grupları | grammar | no |
| /n3-acil/ | Acil Durum · N3 Gramer Hapları | grammar | no |
| /n3-final/ | N3 Final Gramer | grammar | no |
| /kanji-n3-book/ | N3 Okuma · Dinleme | grammar | no |
| /kanji-book-2/ | Kanji Book 2 | kanji | no |
| /radikaller/ | Radikaller | kanji | no |
| /matsuya/ | Matsuya Kelimeleri | phrases | no |
| /business-nihongo/ | Business Nihongo | phrases | no |

Flags:
- EMOJI: none in this file (0 lines).
- PERSONAL: none in site.ts text.
- KEIGO: `/business-nihongo/` and `/is-sinavi/` are business/keigo pages (correct place). Not a flag.

### src/main.ts
Purpose: app bootstrap: ViteSSG setup, theme key, transfer import from old GitHub Pages, error bar, boot-screen exit, chunk-reload guard.
Used by: entry point (Vite).
Key parts: `createApp` ViteSSG export (L21); boot-screen timing (L87–99: 2200 ms, then `.is-going` 1100 ms, then `.is-done`, remove after 700 ms); `touchstart` listener for iOS `:active` (L46); `scrollBehavior` waits for the page to be tall enough before restoring a saved position; storage keys `nihongo-theme`, `nihongo-palette`, `nihongo-material` and the app-lifetime `useTheme/usePalette/useMaterial` calls; `vite:preloadError` reload guard (L65).
Data: sessionStorage `nihongo-left:reloaded`.
Notes: no flags. Boot screen logic here is what makes the logo pieces leave one by one.

### src/pages/index.vue
Purpose: home menu: mentor note, dashboard, tiles in one column (the three block tiles stacked; Gramer last), and a sheet per block. Gramer's sheet steps by level: the N3 step first ("N3 Çalışma Notları", section count in a bitten corner square like the home tiles), then N4 and N5 (`SHEET_TITLE` → "N4/N5 Çalışma Notları"). Sheet tiles show the title only; the tag unfolds on hover/press (`.sheet-more`).
Used by: route `/` (folder `src/pages/`).
Key parts: `ORDER` (L54), `tileOrder` (L78, small blocks first, Gramer last), `BASE_LEVEL` (L79, `/n4/`, `/n5/`), `level` (L80, `'n3' | null`), `n3Pages` (L82), `sheetPages` (L83, N3 step when level is n3, else N4/N5), `N3_TEXT` step label (L329), `TONE`/`SHEET_TONE` (L123–134), `tileStyle` (L140), `tap` (L149), sheet tone on `#sheet-root` (L169–179), `TAG` (L182), `go` (L200), template: MentorNote (L215), HomeDashboard with `#tiles` slot (L224–298), `BaseSheet` (L300), sheet tiles (L316+).
Data: imports `@/lib/dashboard` (`GroupProgress`, `Summary`) and `@/site`.
Notes:
- EMOJI: none.
- PERSONAL: none.
- OWN-TYPE: inline sizes `text-[11px]`, `text-[15px]`, `text-3xl`, `text-2xl`, `text-xl`/`text-base` in the tile and sheet markup (12 hits). Not on the shared study scale, but home is not a study page.
- Learned toggle: not applicable (home).
- Tiles: `tap cell-bitten` button (title under the `icon-plate tap-ico ico-float` icon; 5:4, Gramer 5:2). The count drop `.cell-drop` sits in a rounded hole cut into the tile's corner (`.cell-bitten` mask), bobs (`drop-bob`), and on hover/press fills dark with a white number. The ring has no spark; at 0% no bar is drawn.
- Heading: `<HomeHeading kanji="勉強">`.
- No progress ring on tiles. The sheet (block + N3 step) is saved on `go()` (`nihongo-home:sheet`, sessionStorage) and reopened when the reader comes back (`navDir === 'back'`).
- Hover: DotField tiles keep their colour (only the dots move); `.sheet-tile` hover only moves the arrow.

### src/pages/n5/index.vue
Purpose: N5 page; renders the shared guide from data.json.
Used by: route `/n5/` (site.ts L136). Target of home tile `ORDER`, `TAG` (index.vue L189).
Key parts: `usePage('/n5/')` (L8), `GuidePage` (L13).
Data: `./data.json` (imported, cast to `GuideData`).
Notes: no flags in the file itself. All content and learned toggles come from GuidePage (`src/components/guide/GuidePage.vue`, renders `LearnedStamp` per section).

### src/pages/n5/data.json
Purpose: N5 guide content (the whole N5 page).
Used by: `src/pages/n5/index.vue` via GuidePage.
Data: 7406 lines, JSON object with keys `hero`, `toc`, `sections`, `quizzes`. Shape per GuideData (`guide/types.ts`).
Notes: no emoji and no personal text now (flags cleared). Typographic marks only inside Japanese/Turkish prose.

### src/pages/n4/index.vue
Purpose: N4 page: shared guide plus a link card to lessons 13–15.
Used by: route `/n4/` (site.ts L149). Home tile via `ORDER`/`TAG`.
Key parts: `usePage('/n4/')` (L11); `GuidePage` (L16); link section (L20–39) with a `課` glyph plate and `RouterLink` to `/n4/13-15/` (L25).
Data: `./data.json`.
Notes:
- EMOJI: none in the file.
- OWN-TYPE: `text-xl` on the 課 glyph (L29) and `text-sm`/`text-xs` (L21, L35). Consider the shared scale.
- The 13–15 card has Turkish text in the component (L22, L35); a learner-facing string, not PERSONAL.

### src/pages/n4/data.json
Shape: top-level keys `hero`, `toc`, `sections`, `quizzes`.
- `hero`: `title`, `lead`, `badge`.
- `toc`: 11 items `{label, links[]}`.
- `sections`: 49 items `{id, blocks[]}`, 446 blocks in total.
- `quizzes`: 15 items `{n, title, sub, items[]}`.
Size: 5238 lines, 203 KB.
Emoji (about 250 occurrences, content only): `hero.title` (1), `hero.badge` (1), `toc[].label` (11), `toc[].links[].emoji` (49), `sections[].blocks[].icon` (48), `sections[].blocks[].html` (67), `sections[].blocks[].title` (15), `sections[].blocks[].tag` (46), `quizzes[].title` (3). Sample: 🌻 in hero, 📖 💡 ⚖️ 🈹 📝 are common.
Notes: flags:
- EMOJI: yes, heavy.
- KEIGO: section `keigo` and its toc link moved to `/business-nihongo/`. One line stays in the verme/alma note ("Kibar (keigo)" あげる→差し上げる), part of that topic.
- PERSONAL: none found (matches are example sentences).
- No inline px.

### src/pages/n4/13-15/index.vue
Purpose: lessons 13–15 page: contents, grammar points, dialogues, two mastery tests (via MasteryQuiz).
Used by: route `/n4/13-15/` (hidden in site.ts L164–173); linked from `src/pages/n4/index.vue` L25; `src/lib/dashboard.ts` L92 (`1315:` prefix), L122 (`'/n4/13-15/': 2`); `src/lib/transfer.test.ts` L119.
Key parts: `Grammar`/`Dialogue`/`Q` types (L19–41); `usePaged` (L52); `lastOfUnit` (L58); `L` i18n table (L60–70); `build` (L77); `open` (L87); template contents nav (L111–134), grammar article with `LearnedStamp` at unit end (L137–155), dialogue article with `LearnedStamp` (L157–170), tests section with `MasteryQuiz` (L172–197), `PagerNav` (L199).
Data: `./data.json`; storage keys `1315:test1`, `1315:test2` (MasteryQuiz).
Notes:
- EMOJI: none (0 lines).
- Learned toggle: present (L154 unit end, L169 dialogues). Pass.
- OWN-TYPE: `text-[15px]` (L117, L126, L174), `text-[17px]` (L149), `text-[1.4rem]` (L165), `text-2xl`/`text-3xl`/`text-xl`, `text-lg`, `text-base` (L99, L109, L147, L164, L150). Dialogue lines use `text-[1.4rem]` on phones.
- Uses MasteryQuiz (one test engine): pass.
- No KEIGO or PERSONAL.

### src/pages/n4/13-15/data.json
Shape: top-level keys `pages`, `questions`.
- `pages`: 31 items `{t, sec, pattern, exp, form, ex, name}` (grammar entries `t: 'g'`; dialogues `t: 'r'` with `title`, `lines`).
- `questions`: 30 items `{q, hint, opts, a, why, tn}`, `tn` 1 or 2.
Size: 1681 lines, 51 KB.
Emoji: none.
Notes: no flags. Clean.

### Flags summary (this map)
- EMOJI: none in the N5 and N4 files (cleared).
- PERSONAL: none (cleared).
- KEIGO: `n4/data.json` keigo section moved out; only the verme/alma note remains.
- OWN-TYPE: `src/pages/index.vue` (tile and sheet sizes); `src/pages/n4/13-15/index.vue`; `src/pages/n4/index.vue`.
- DEAD: check `index.vue` `.cell-tile-ring` and `--dash` before removing.
- NO-LEARNED: none (N5 and N4 learn toggles come from GuidePage; 13-15 has its own).

## N3 pages

Folders: `src/pages/blue-book/`, `src/pages/n3-final/`, `src/pages/n3-acil/`, `src/pages/n3-kelime/`, `src/pages/kanji-n3-book/`.
Routes come from `src/site.ts` (blue-book L175, n3-kelime L189, n3-acil L202, n3-final L216, kanji-n3-book L231).
Mapped by reading the files listed below and grepping importers. No source file was edited.

### Flag summary
- PERSONAL: none (`n3-final/data/analysis.json` deleted, `n3-acil/glance.ts` still uses "Senin zayıfların" wording, to be checked).
- KEIGO: `blue-book/data.ts` 4課 keigo block (お・ご〜です, 尊敬語) and `n3-acil/glance.ts` section 7; `n3-final/data/diagnostic.json` (敬語 group), `strategy.json`, `plan.json`.
- EMOJI: `n3-kelime/data.ts` and `n3-kelime/index.vue`: `✗` as text marks in the quiz feedback (L120, L141) and in data (about 15 lines); `blue-book/data.ts` `✓ ✗` in option text (about 8 lines, L71, L385, L416); `n3-acil/glance.ts` ★ in group titles. Typographic, not icons: replace or confirm.
- NO-LEARNED: `kanji-n3-book/index.vue` L97 (listening has no `learn-id`); `n3-kelime/index.vue` per-word `öğrendim` (L286) calls `logLearnedOnce` via `toggleLearned` (L45), so it is fine now.
- DEAD: `kanji-n3-book/data.json` (deleted); unused fields in `n3-final/final.ts` (check `Sheet.items`) and the removed `analysis.json`.

### src/pages/blue-book/index.vue
Purpose: Route page for the school's blue book (できる日本語 中級), 18 lessons in units.
Used by: router (`src/site.ts` L175, path `/blue-book/`).
Key parts: default component; `usePage('/blue-book/')` L7; renders `CoursePage` with `:lessons="LESSONS"` L13, `units`, hero "青い本" L15, lead text L16 (Turkish + Japanese).
Data: `./data` (LESSONS, see next entry).
Notes: No own styles. Learning toggle is inside `CoursePage` (not opened here); verify it calls the learned stamp. Lead text L16 is one long line.

### src/pages/blue-book/data.ts
Purpose: N3 Blue Book lessons (课 1–4 grammar and examples).
Used by: `blue-book/index.vue` L5.
Notes: keigo content in 4課 (see Flag summary) belongs in `/business-nihongo/`. Typographic `✓ ✗` in option text (about 8 lines).

### src/pages/n3-kelime/index.vue
Purpose: basic word groups: group list, word detail, per-word learned toggle, reading/meaning tests.
Used by: router (`src/site.ts` L189, `/n3-kelime/`).
Key parts: `usePage` (L23), `learnedKey`/`logLearnedOnce` (L15, L45, `toggleLearned`), `learned` set (L286 `StampToggle` "öğrendim"), `LearnedStamp :section-id="g.id"` per group (L250), reading/spelling option builders with `✗` feedback (L120, L141), `h1` (L197).
Notes: uses LearnedStamp, StampToggle. Own font sizes (17 hits, to check against the study scale). Typographic `✗` in feedback text (not an icon).
- Icons sit on `.icon-plate` (tone plate, control radius); tappable rows/cards use `.tap`.

### src/pages/n3-kelime/data.ts
Purpose: word groups (`Word`, `Group`, `GROUPS` at L137) and reading-trap helper (`readingTraps` L252).
Used by: `n3-kelime/index.vue` L19; `src/site.ts` (`GROUPS` for n3-kelime).
Data: array of groups; each word has `w`, `r`, `tr` (no emoji field).
Notes: typographic `✗` in some trap texts (about 15 lines).

### src/pages/n3-acil/index.vue
Purpose: "Acil Durum" last-hours N3 grammar cards: "Göz at" lists all structures, "Çalış" hands over to `ExamCram`.
Used by: router (`src/site.ts` L202, `/n3-acil/`).
Key parts: `import.meta.glob('./glance.ts')` L21 (reads `GLANCE`), `total` L34, `yomi` L37 (kana reading of the sentence), tabs L39–45 (`read`, `practice`), header with `Siren` icon L49–58 (h1 `text-xl` L55), group list L62–77 (group title `h2` L64 shows `grp.title` with ★ and "Senin zayıfların"), item card L66–74 (`text-[15px]` L68, `text-xl` L67, `text-lg` L71), `LearnedStamp section-id="glance"` L79, `ExamCram` for "Çalış" L83.
Data: `./glance.ts`.
Notes:
- PERSONAL: group titles from glance.ts L7, L15, L23 ("★ Senin zayıfların 1/2/3") are displayed at L64. Remove the "Senin zayıfların" wording and the ★.
- OWN-TYPE: text-[15px] L68, text-xl L55/L67, text-lg L71, text-sm L56/L69/L72/L73.
- Stamp: "Göz at" tab has a learned stamp (L79); "Çalış" is `ExamCram` (outside, not opened).
- KEIGO: moved out (group 7 is now edilgen/ettirgen only).

### src/pages/n3-acil/glance.ts
Purpose: The data for "Göz at": 14 groups, 60 items (pattern, meaning, use, example, reading, translation).
Used by: `n3-acil/index.vue` L21 (glob).
Key parts: `interface GlanceItem` L1, `GlanceGroup` L2, `export const GLANCE` L5.
Data: 130 lines, 14 groups, 60 items. Item = `{ g, meaning, use, ex, tr }`. Example strings use the site's ruby notation `{漢字|かんじ}` and `[[ ]]` for the key part.
Notes:
- PERSONAL: group titles L7, L15, L23 ("★ Senin zayıfların …"). Remove.
- KEIGO: removed; group is "7 · Edilgen / ettirgen".
- EMOJI: ★ in titles L7, L15, L23, L31, L40 (decorative, 5 titles). ✗ and ✓ inside text are allowed as prose.

### src/pages/n3-final/index.vue
Purpose: N3 Final Gramer: plan, grammar, compare, strategy, practice, test tabs.
Used by: router (`src/site.ts` L216, `/n3-final/`).
Key parts: `usePage('/n3-final/')` (L49), `tabs` (L53), `StudyTabs` (L104), `LearnedStamp` sections `plan` (L163), `grammar` (L223), `compare` (L263), `strategy` (L286); `MasteryQuiz` (L260 mini quiz, L327 test); `QuizHistory`; `JlptExam` for the diagnostic.
Data: imports `./data/*.json` (grammar, sheets, plan, practice, diagnostic, cheat, strategy); `final.ts` types.
Notes: no emoji; 31 own font-size hits (check against the study scale). analysis.json no longer imported (deleted).

### src/pages/n3-final/final.ts
Purpose: types (`MiniQ`, `Grammar`, `Sheet`, `Plan`, `Cheat`, `Strategy`, `PracticeQ`) and `EXAM_ID = 'n3final'` (L68).
Used by: `n3-final/index.vue` L20–31.
Notes: `EXAM_ID` keys the JlptExam diagnostic storage (`nihongo-exam:n3final:…`). Unused fields to check: `Sheet.items`.

### src/pages/n3-final/data/grammar.json
Purpose: 92 grammar entries for the Gramer tab.
Shape: array of 92 `{ id, title, priority (1|2|3), importance, weak?, meaning, formation[], logic, examples[[jp,tr]], compare?{with, rows}, exam{q,opts,a,why}, expects, solve, mistake, memory, sheet }`. 272 KB, 6483 lines.
Used by: `n3-final/index.vue` L44 (via `final.ts` `Grammar` type).
Counts: priority 1 = 38, 2 = 42, 3 = 12. `importance`: Yüksek 51, Çok yüksek 37, Orta 4. `weak: true` on 9 entries (PERSONAL flag; shown L210, L227). `sheet` on 60 entries (not rendered).
Emoji: none (only text).
Notes: fine otherwise. Tell the editor that `weak` and `sheet` are the fields to clean.

### src/pages/n3-final/data/sheets.json
Purpose: 10 comparison sheets (A–J) for the Karşılaştır tab.
Shape: array of 10 `{ id, title, items[], meaning, attach[], examples[[jp,tr]], table[][], traps[], mini{q,opts,a,why} }`, 783 lines, 29 KB.
Used by: `n3-final/index.vue` L45 (Karşılaştır tab L266–304, `MasteryQuiz` L300).
Notes: `items` is not rendered (DEAD field). No emoji. Some text contains ＿＿ blanks (normal).

### src/pages/n3-final/data/plan.json
Purpose: Five-day plan (`days[5]`) plus a note.
Shape: `{ days[5], note }`, 254 lines, 10 KB. Day item: `{ day, title, study[], grammar[], sheets[], questions, memorize[], beforeSleep[] }`.
Used by: `n3-final/index.vue` L46, Plan tab L146–179.
Notes: day 4 title has `{受身|うけみ}・{使役|しえき}・{敬語|けいご}` (KEIGO-leaning). Emoji: `↔` x1 (text only). `note` L254 is generic. Shown day cards use `CalendarDays` icon (not emoji).

### src/pages/n3-final/data/practice.json
Purpose: 48 targeted practice questions for the Test tab.
Shape: array of 48 `{ topic, q, opts[], a, why }`, 577 lines, 18 KB. 12 topics.
Used by: `n3-final/index.vue` L51 (drill L108–117, mix L112).
Emoji: `★` x8 (text marker "★ işaretli" in questions/explanations, prose). Not decorative.
Flags: none personal.

### src/pages/n3-final/data/diagnostic.json
Purpose: The 30-question diagnostic test, run by `JlptExam` (45 minutes).
Shape: `{ id, part, title, how, groups[12] }`, 427 lines, 16 KB. Group = `{ title, items[] }`; 30 items total.
Used by: `n3-final/index.vue` L50, Test tab L347–352.
Flags: KEIGO in group 敬語 (L312–341: おっしゃいます, いらっしゃいます; why L317, L341). `how` L5 contains ★ (text). Not personal; the `source` line in index.vue L349 says the questions are original.
Emoji: `★` x13 (question marks, prose).

### src/pages/n3-final/data/cheat.json
Purpose: One-page cheat sheet table.
Shape: `{ rows[64][] }` first row = header (`Kalıp`, `Anlam (çok kısa)`, `İpucu / tuzak`), 323 lines, 8.6 KB.
Used by: `n3-final/index.vue` L47, Plan tab table L180–200.
Emoji: none.

### src/pages/n3-final/data/strategy.json
Purpose: Six solving strategies with an example each.
Shape: array of 6 `{ id, title, asks, identify, clue, eliminate, trap, fastest, example{q,opts,a,why} }`, 127 lines, 6 KB.
Used by: `n3-final/index.vue` L48, Strateji tab L308–326.
Flags: KEIGO line 111 (`いらっしゃる/まいる`, `お～になる/お～する`). Emoji: `★` x8 (prose), `↔` x1 (text).


### src/pages/kanji-n3-book/index.vue
Purpose: N3 reading (問題4・5) and listening (聴解 問題1・2) from the N3 Kanji Book. Kanji/vocabulary questions were moved to Radikaller (comment L15–21).
Used by: router (`src/site.ts` L231, `/kanji-n3-book/`).
Key parts: list view L41–82 (`text-6xl` 読解 hero L43, h1 `text-2xl` L44, reading part cards L50–64 with `READING` counts, listening cards L69–80 from `LISTENING`), reading view L85–92 (`StudyHeader`, `ReadingLesson` with `:learn-id` L91), listening view L95–98 (`ListeningLesson` L97, no `learn-id`), state `listen` L25, `readPart` L27, `home()` L32–35.
Data: `./listening`, `./reading`; `data.json` NOT imported (DEAD).
Notes:
- NO-LEARNED: listening (L97) passes no `learn-id`, while reading (L91) does. Check `ListeningLesson.vue` (outside, not opened) for a stamp.
- OWN-TYPE: text-6xl L43, text-2xl L44, text-sm L48/L59/L67/L78/L79.
- Emoji: none in this file. Reading/listening texts use ✓ ✗ as prose marks (allowed).

### src/pages/kanji-n3-book/reading.ts
Purpose: 問題4・5 texts with questions, plus the how-to text for each part.
Used by: `kanji-n3-book/index.vue` L13.
Key parts: `READING_HOW` L8 (keys 4 and 5), `export const READING` L13 (7 groups with `mondai`, `title`, `passage[{jp,tr}]`, `items[{no,q,opts,a,why}]`, 266 lines).
Notes: no emoji. Ruby notation `{漢字|かんじ}`, `[[ ]]` key sentences.

### src/pages/kanji-n3-book/listening.ts
Purpose: 聴解 問題1・2 scripts, options, solutions, taught step by step.
Used by: `kanji-n3-book/index.vue` L12; type imported by `src/components/ListeningLesson.vue` (outside, grep).
Key parts: `type Speaker` L10, `interface ListeningItem` L12, `interface ListeningPart` L31, `export const LISTENING` L45 (2 parts `l1`, `l2`; about 14 items; 623 lines).
Notes: no emoji. ✓/✗ in solution text (prose).


## Kanji and work pages

Scope: src/pages/radikaller, kanji-book-2, matsuya, business-nihongo, is-sinavi, chukyu1. Routes from src/site.ts (L106 is-sinavi, L120 chukyu1, L244 kanji-book-2, L257 radikaller, L270 matsuya, L283 business-nihongo). Line numbers are from the files as they are now.

Flag summary (updated 2026-12-22): EMOJI cleared in matsuya and is-sinavi; typographic `✓ ✗` remain in is-sinavi/quiz.ts. NO-LEARNED: chukyu1 learn tab still open; matsuya words now have a StampToggle. OWN-TYPE in all six pages. PERSONAL cleared in matsuya. KEIGO in matsuya, is-sinavi, chukyu1 (business content, correct place). DEAD candidates in lib/content/prep exports.

### src/pages/radikaller/index.vue
Purpose: Radical (部首) study page: learn cards per radical, tests, progress and top-miss lists. Route /radikaller/.
Used by: router (`src/site.ts` L257).
Key parts: `usePage` (L3 import), `learnedKey`/`logLearnedOnce` (L3), `StampToggle` (L15 import), MasteryQuiz via prepTests, ScorePills, QuizHistory.
Notes: uses MasteryQuiz, StampToggle, ScorePills (components/radikaller). OWN-TYPE: 63 font-size hits (check against the study scale). No emoji, no PERSONAL, no KEIGO.
- Icons sit on `.icon-plate` (tone plate, control radius); tappable rows/cards use `.tap`.
- `onFinish`: a radical test passed at 75% or more marks all its kanji learned and the radical studied (then `requestSync`).

### src/pages/radikaller/guide.ts
Purpose: Turkish radical guide: position names and per-radical explanations.
Used by: radikaller/index.vue L29 (GUIDE, POSITION_TR), radikaller/guide-en.ts L1 (type only).
Key parts: type Position L9, interface RadicalGuide L11, POSITION_TR L25, GUIDE L36 (Record keyed by radical char).
Data: inline object, 80 lines.
Notes: Used-by-import OK. Not DEAD (imported).

### src/pages/radikaller/guide-en.ts
Purpose: English mirror of guide.ts for EN mode.
Used by: radikaller/index.vue L30 (GUIDE_EN, POSITION_EN).
Key parts: POSITION_EN L4, GUIDE_EN L17.
Data: inline, 319 lines.
Notes: Keep in sync with guide.ts when a radical changes.

### src/pages/radikaller/data.json
Purpose: 55 radicals with their kanji and words.
Used by: radikaller/index.vue L28; src/lib/kanji-similar.ts L1 imports it.
Data: array[55] of { id, radical, variants[1], name_jp, name_romaji, meaning_tr, meaning_en, kanji[15] }. Each kanji item holds the character and words[]. 183,734 bytes, 8,846 lines.
Notes: no emoji.

### src/pages/kanji-book-2/index.vue
Purpose: Kanji Book 2 study page: units, blocks, learn cards, unit/block/mix tests, progress and top-miss lists. Route /kanji-book-2/.
Used by: router (`src/site.ts` L244).
Key parts: `learnedKey`/`logLearnedOnce` (L4), `usePage('/kanji-book-2/')` (L43), `logLearnedOnce` call (L304), `StampToggle` (L576, L687), `MasteryQuiz`, `KanjiLearnCard` and `Kb2Plan` components.
Notes: 43 font-size hits (check against the study scale). Offered in Turkish and English (`langs` tr, en); every label is a [tr, en] pair, StudyPlan has both texts. No emoji.

### src/pages/kanji-book-2/data.json
Purpose: Kanji Book 2 units and kanji data.
Used by: `kanji-book-2/index.vue` L26.

### src/pages/matsuya/index.vue
Purpose: restaurant work-Japanese study: word categories, scenes, order slips, learn toggles, tests. Route /matsuya/.
Used by: router (`src/site.ts` L270).
Key parts: `usePage` (L40), `source`/`all`/`cats` (L42–45), tabs (L55), `LEARNED` key `nihongo-matsuya:learned` (L71), `toggleLearned`/`learnedIn` (L94–111), `logLearnedOnce(learnedKey('/matsuya/', k))` (L101), `LearnedStamp` scene/slip/category sections (L262, L296, L333), `StampToggle` per word (L323), `MasteryQuiz` pool build (L145–146).
Notes: 25 font-size hits. No emoji. Words have a learned toggle (StampToggle) and sections have LearnedStamp.
- Icons sit on `.icon-plate` (tone plate, control radius); tappable rows/cards use `.tap`.

### src/pages/matsuya/menu.ts
Purpose: menu categories and online order slips (`MENU_CATEGORIES`, `ONLINE_SLIPS`).
Used by: `matsuya/index.vue` L25; imports types from work.ts L1.

### src/pages/matsuya/work.ts
Purpose: extra categories, scenes and slips (`EXTRA_CATEGORIES`, `SCENES`, `SLIPS`).
Used by: `matsuya/index.vue` L26; `menu.ts` L1 (types).

### src/pages/matsuya/data.json
Purpose: matsuya word categories (`words` arrays of `w`, `r`, `tr`).
Used by: `matsuya/index.vue` L24.
Notes: no emoji.

### src/pages/business-nihongo/index.vue
Purpose: Business Japanese course page (ISI 中級Ⅰ). Renders the shared CoursePage with LESSONS. Route /business-nihongo/.
Used by: site.ts L283.
Key parts: L4 CoursePage (components/textbook/CoursePage.vue), L5 LESSONS import, L8 usePage('/business-nihongo/'), L13 hero text and lead text.
Data: ./data.ts.
Notes: target page for keigo moved from other pages. No EMOJI, no own font sizes.

### src/pages/business-nihongo/data.ts
Purpose: lesson content for the business course.
Used by: business-nihongo/index.vue L5.
Current content: LESSONS (L8) has 2 lessons: first id 'keigo' '敬語の基本 · Keigo temelleri' (moved from n4, n3-acil glance and ExamCram; 3 grammar points, 10 words, 4 quiz items), then id '1', title '中級Ⅰ 1課 · 社内のお知らせ'. Lesson fields: id, title, sub, goals[] (4), readings[], grammar, boxes, words, exercises, quiz. Readings (L21, L61, L91, L123) cover: company notice, a conversation inviting a senior, the ISI summer party notice, and 尊敬語 / special verbs. Further sections at L135 (〜ていただく), L145 (よろしければ), L155 (〜っていうのは), L166 (ビジネス文書の表現), L226 (4. 敬語の練習 exercise), L239 (1. 予習 vocab and examples). Reading items: title, intro, lines[{who, jp, tr}], and questions/form/meaning/note/examples/items in the other sections.
Data: inline TypeScript, 268 lines. Type Lesson from components/textbook/types.
Notes: it already has keigo content (L123, L226). Add the moved keigo here. Nothing emoji. Source note at L5-7 names photos in assets/ss_data (check that no scanned material is committed, per the copyright rule).

### src/pages/is-sinavi/index.vue
Purpose: business-Japanese exam prep hub: bunpo, rp, yazili, keigo, sakubun, speech apps with learn and test tabs. Route /is-sinavi/.
Used by: router (`src/site.ts` L106).
Key parts: `usePage` (L29), `App` type (L31), `APPS` (L32, with keigo icon glyph `敬`), `TESTS` (L40), `MasteryQuiz` (L123), `LearnedStamp` (L241, L271, L280, L335, L362, L372, L421, L480), keigo tab (L424–480), `h1` (L489).
Notes: keigo here is the business-exam content (correct place). Own font sizes (70 hits). No emoji now.
- Icons sit on `.icon-plate` (tone plate, control radius); tappable rows/cards use `.tap`.

### src/pages/is-sinavi/prep.ts
Purpose: data for RP (role-play sets), blanks, definitions, verbs, polite pairs, rules, converting, easy steps.
Used by: is-sinavi/index.vue L17; quiz.ts L7.
Key parts: RP L31 (RpSet[]), CRITERIA L242, BLANKS L289, DEFINITION L313, VERBS L336 (keigo), POLITE L359 (keigo), RULES L380, RULE_TRAP L412, CONVERT L424 (keigo), kanjiOf L503, kanaOf L505, EASY L511.
Data: inline, 535 lines.
Notes: KEIGO in VERBS, POLITE, CONVERT. DEAD candidates: exports used only inside this file: Step L10, RpSet L20, Blank L265, Verb L330, Pair L351, Convert L415 (types). Check kanjiOf/kanaOf use in quiz.ts L7 (used).

### src/pages/is-sinavi/bunpo.ts
Purpose: grammar items for the bunpo app.
Used by: is-sinavi/index.vue L20; quiz.ts L5.
Key parts: BItem L6, SECTIONS L18, ITEMS L29.
Data: inline, 108 lines. Each item: id, sec, w, r, tr, ex, exTr, optional note.
Notes: no real emoji; L76 has ↔ inside a Turkish gloss (typographic, fine).

### src/pages/is-sinavi/bunpo-key.ts
Purpose: answer key for the bunpo exercises (numbered sentences with explanations).
Used by: is-sinavi/index.vue L18 (KEY).
Key parts: KeyLine L5, KeySection L11, KEY L19.
Data: inline, 178 lines.
Notes: no flags.

### src/pages/is-sinavi/sakubun.ts
Purpose: essay (sakubun) template, tips, model essay, outline, themes, and speech lines.
Used by: is-sinavi/index.vue L21; quiz.ts L6.
Key parts: Part L9, TEMPLATE L20, TIPS L29, MODEL L38, OUTLINE L56, THEMES L68, SpeechLine L76, SPEECH L82, SECTION_TR L88.
Imports: chukyu1/data.json (speech) L6 and chukyu1/lib toNotation L7 (cross-page import).
Data: inline, 95 lines.
Notes: sakubun/speech content duplicates the chukyu1 pages. Check for duplicate source before moving.

### src/pages/is-sinavi/quiz.ts
Purpose: builds MasteryQuiz questions for every is-sinavi test pool.
Used by: `is-sinavi/index.vue` L22 (POOLS, VOCAB, build, labelOf).
Key parts: `VOCAB` (L34), `POOLS` (L47), `build` (L136), option feedback (L195, L327, L335; `✓`/`✗` as text marks in quiz explanations), `labelOf` (L339).
Notes: typographic `✓ ✗` in explanation text, not icons (about 3 lines). Confirm if it should become icons.

### src/pages/chukyu1/index.vue
Purpose: intermediate-1 exam page: exam calendar, study plan, exam tabs (vocab, keigo, patterns, practice), writing, speech, role-play, worksheets. Route /chukyu1/.
Used by: site.ts L120.
Key parts: L26-40 imports from content/lib; L68 mounted, L72 onMounted; L84-101 route query and openExam; L110 SPECIAL; L115 LEARN set; L116 tabs; L126 tab; L137 guard (leave-test guard); L167 MONTHS; L178 ready(); L193 learnTabs; L208 learnPart; template: exam L456; MasteryQuiz L374; TypedQuiz L387; MissingCard L445; RolePlay L457; Sakubun L475; Speech L476; learn tab L480, keigo section L493-512, teineigo/polite lists L513, business patterns L520-530, dialogues L543, roleplays L551; worksheets L580; practice tab L564; exam calendar h2 L687; plan h2 L744; StampSeal (plan checkbox) L767; h1 L621.
Data: ./content.ts, ./lib.ts, ./data.json.
Notes:
- NO-LEARNED: learn tab (vocab L489, keigo, teineigo, polite words, patterns) has no LearnedStamp and no logLearnedOnce. Only the exam readiness and the plan checkboxes record progress.
- OWN-TYPE: text-[15px] (14), text-[1.1rem] at L551, text-[15px] at L469.
- KEIGO: keigo verbs, teineigo, polite words, keigo rules, business patterns (L493-530). Move to /business-nihongo/.
- PERSONAL: a single school, class, teacher and exam calendar (L622 and data.json meta). Remove or generalise.

### src/pages/chukyu1/lib.ts
Purpose: text-matching, boxes, progress storage (localStorage 'nihongo-chukyu1:progress'), readiness, study plan.
Used by: chukyu1/index.vue (imports), chukyu1/content.ts L5, chukyu1/lib.test.ts L3, is-sinavi/quiz.ts L2-3, is-sinavi/sakubun.ts L7, components/chukyu/TypedQuiz.vue L9, Worksheet.vue L8, RolePlay.vue L9, Sakubun.vue L7, Speech.vue L19.
Key parts: L24 toNotation, L29 convertData, L47 normalize, L55 isAccepted, L66 boxSource, L85 TypedItem, L103 orderPieces, L112 orderRight, L119 PROGRESS_KEY, L121-170 progress types, L174 progressTick, L184 getProgress, L198 saveProgress, L214 examOf, L258 bumpRehearsal, L270 setExamField, L285 recordResults, L319 isKnown, L322 readiness, L327 saveReadiness, L337 mistakes, L346 prioritize, L356 togglePlan, L368 daysUntil, L377 nextExamDay.
Data: localStorage key above. Imports lib/ruby, lib/study-log, lib/sync.
Notes: DEAD candidates: export saveProgress L198 and isKnown L319 are not imported outside this file (check if they are used inside lib.ts before removing). Used by many components so keep the rest.

### src/pages/chukyu1/lib.test.ts
Purpose: tests for lib.ts and content.ts.
Used by: vitest (not the app).
Key parts: 157 lines. Imports lib, content and ruby.
Notes: do not add new tests (CLAUDE.md).

### src/pages/chukyu1/content.ts
Purpose: builds the chukyu1 data from data.json: exams, vocab items, keigo types, quiz sets, readiness ids.
Used by: chukyu1/index.vue, lib.test.ts L23.
Key parts: types ScopeSet L17, Exam L25, Day L39, Vocab L47, KeigoVerb L56, KeigoRule L67, Pattern L74, Dialogue L86, Data L112, DATA L138, EXAMS L141, examById L144, SKILL_TR L147, TOPIC_TR L155, SHEET_TITLE L170, ITEMS L391, examSets L410, patternItems set at ~L420 (sub 'Kalıp ↔ anlam'), sheetIds L429, hasSheets L434, readinessIds L437.
Data: ./data.json (raw), ./lib (convertData, orderPieces).
Notes: KEIGO types (KeigoVerb, KeigoRule). DEAD candidates: TOPIC_TR L155, SKILL_TR L147, SHEET_TITLE (used by index), readinessIds (used by index? check). ↔ in a UI subtitle at ~L420 (typographic, allowed in prose only; this is a label).

### src/pages/chukyu1/data.json
Purpose: all chukyu1 content (exam calendar, vocab, keigo, dialogues, role-plays, worksheets, essay, speech).
Used by: chukyu1/content.ts L4, is-sinavi/quiz.ts L4, is-sinavi/sakubun.ts L6.
Data: top-level keys meta{title, school, class, teacher, announcement_posted, exam_week, language_of_explanations, furigana_format, data_status_legend, important_notes[3]}, calendar[6 days, 8 exams], vocab[40], keigo_verbs[12], teineigo[4], polite_words[10], keigo_rules[5], business_patterns[10], worksheets{7 sheets}, dialogues{3}, roleplays{3}, sakubun{rules_tr, structure[6], practice_theme, model_essay, reusable_phrases[7], drill_themes_tr[4]}, speech. 78,942 bytes, 2,878 lines.
Notes: PERSONAL in meta (school, class, teacher). EMOJI check: one pictographic character on line 111 inside format_tr text; verify and remove if decorative.

## Components

Scope: every file under `src/components/` (incl. chukyu, guide, kanji, radikaller, textbook). "Used by" = real imports (`import ... from`) under `src/`; `pages/` paths are relative to `src/pages/`. Line numbers are from the current tree.

HOVER-DARK check: no hover/active rule in any component sets an ink/black background. Dark backgrounds that are not hover (for the record): `MasteryQuiz.vue:302` (toast `bg-ink`), `StudyHeader.vue:65` (info popover `bg-ink`, opens on click).

### src/components/ActivityStreak.vue
Purpose: 16-week activity grid with day detail and four extra counters (Monoxer, reading, listening, watching) on home.
Used by: HomeDashboard.vue.
Key parts: props `days, tr, picked` (L16); emit `count`, `pick` (L22); `levelFor` (L30); `NAMES`/`HINTS` with `watching` ("İzleme", hint "Netflix, YouTube…") (L38–48); `BADGE_TEXT` (L51); `ICON` map (L84, Layers/BookOpen/Headphones/Tv); `bump` (L85); `pickedExtras` (L89).
Data: receives summary `days` map; no storage.
Notes: `DayBadgeIcon` import. Own font sizes (6 hits). Card ground: positive 5%. Extra tiles use `tap tap-tint` with `icon-plate tap-ico` icons.

### src/components/AppIcon.vue
Purpose: the one icon component: maps a name to a lucide-vue-next icon (`ICONS`, L112; `IconName` type L215).
Used by: every component and page that draws an icon (no file imports lucide-vue-next directly any more).
Key parts: `ICONS` map (name → lucide component; kebab names like `chevron-right`); `IconName`; prop `name`. Dynamic icons pass a name: `<AppIcon :name="ok ? 'check' : 'x'">`.
Notes: the only place lucide is imported. A new icon: add it to `ICONS`, then use its name. Always aria-hidden.

### src/components/AudioSegment.vue
Purpose: plays one clip segment with play/pause, seek bar, and a played event.
Used by: JlptExam.vue.
Key parts: props (L21); emit `played` (L30); `play` (L111); `pause` (L131); `seek` (L136).
Data: audio element; no storage.
Notes: buttons `bg-primary` (L166, L175). Own font sizes in template (`text-sm`).

### src/components/BackButton.vue
Purpose: back control in header or inline; registers section-level back handlers.
Used by: SiteLayout.vue.
Key parts: export `SECTION_BACK` (L10), `registerSectionBack` (L11); props `label, variant` (L31); emit `click` (L32).
Data: none.
Notes: none.

### src/components/BackToTop.vue
Purpose: places rei-kit/web's `BackToTop` (scroll-percentage ring) fixed at the frame's bottom-right; the button itself is rei-kit's.
Used by: SiteLayout.vue (`v-if="!playing"`); targets `<main id="main">`.
Key parts: prop `label`; `for="main"`, `threshold` 320; `.to-top` positioning (scoped).
Data: none.
Notes: its bottom offset is set in main.css `.to-top` (L1322–1328): above the floating tabs and above PagerNav's sticky bar. No emoji.

### src/components/BackupSheet.vue
Purpose: export/import backup file and cloud sync code sheet.
Used by: SiteLayout.vue.
Key parts: emit `exported` (L16); `exportFile` (L28); `copy` (L43); `onFile` (L53); `check` (L62); `apply(merge|replace)` (L66); `run` (L85); `link` (L97).
Data: localStorage progress keys via backup lib; sync code.
Notes: own font size `text-[..px]` (1 hit).

### src/components/BrandLogo.vue
Purpose: wordmark: BrandMark + REINIHONGO as stacked cut-out letters (I and the letter after it overlap further: `fit`). No animation.
Used by: SiteFooter.vue, SiteLayout.vue.
Key parts: `fit()` (is-i / after-i); `--logo-h`, `--logo-cut`.
Data: none.
Notes: uses BrandMark.

### src/components/BrandMark.vue
Purpose: レイ + turned 日本語 as baked Noto Sans CJK JP paths (Bold / Black, OFL), viewBox 1844×784, coloured with the palette primary. index.html's boot screen uses the same three paths; favicon/PNG icons still use the older Klee One outlines.
Used by: BrandLogo.vue.
Key parts: props `size, label` (L21); `width` (L22).
Data: none.
Notes: none.

### src/components/chukyu/MissingCard.vue
Purpose: per-exam notes card (text and photo notes), saved per exam.
Used by: chukyu/RolePlay.vue, chukyu1/index.vue.
Key parts: props `examId, strategy` (L16); `Note` (L23); `save` (L51); `addText` (L69); `downscale` (L76); `onFiles` (L100); `remove` (L122).
Data: localStorage `nihongo-chukyu1:notes:${examId}` (L31).
Notes: own font sizes (3 hits).

### src/components/chukyu/RolePlay.vue
Purpose: dialogue role-play: read, step, or self-check modes with hidden own lines.
Used by: chukyu1/index.vue.
Key parts: props `sets, passCriteria, selfCheck` (L22); `mode` (L84); `reset` (L98); `isMine`/`veiled` (L114-115); `atEnd` (L118).
Data: none stored here.
Notes: NO-LEARNED (learning section, uses StampSeal only, no LearnedStamp/logLearnedOnce). Imports MissingCard, JpText, StampSeal. Own font sizes (5 hits).

### src/components/chukyu/Sakubun.vue
Purpose: writing practice (sakubun) with char counter, timer, drafts, attempts.
Used by: chukyu1/index.vue.
Key parts: props `sakubun` (L18); `Step`/`Attempt` (L26, L31); `saveDraft` (L80); `start`/`pause`/`resetTimer` (L142-154); `count` (L166); `insert` (L172).
Data: draft and attempts saved to storage (see saveDraft L80).
Notes: NO-LEARNED. Own font sizes (7 hits).

### src/components/chukyu/Speech.vue
Purpose: speech rehearsal with timer, line list, romaji/translation toggles, rehearsal count.
Used by: chukyu1/index.vue, is-sinavi/index.vue, is-sinavi/sakubun.ts.
Key parts: props `speech` (L31); `lines`/`grammar` (L60-61); `start`/`pause` (L96-101); `finishRehearsal` (L119); `isOpen` (L139).
Data: exam record `speech_rehearsals`, `last_speech_sec`.
Notes: NO-LEARNED. Own font sizes (4 hits). Hover `text-ink-soft hover:text-ink` (L451) only.

### src/components/chukyu/TypedQuiz.vue
Purpose: typed/arrange quiz for chukyu items.
Used by: chukyu1/index.vue, is-sinavi/index.vue.
Key parts: props `items, storageKey` (L27); emit (L28); `persist` (L90); `resume` (L110); `check` (L153); `selfMark` (L165); `proceed` (L179).
Data: storage via `storageKey`.
Notes: OWN quiz loop, against the one-test-engine rule (should use MasteryQuiz). EMOJI-type glyphs `✓ ✗` as options (L72). Imports MissList, QuizResults, LeaveTestSheet.

### src/components/chukyu/Worksheet.vue
Purpose: fill-in worksheet (box, write, choice) with check and score.
Used by: chukyu1/index.vue, chukyu1/content.ts.
Key parts: exports `SheetItem` (L16), `Sheet` (L25); props `sheet, title` (L37); emit `checked` (L38); `choose` (L61); `check` (L88); `score` (L85).
Data: none.
Notes: OWN quiz loop (check + score). NO-LEARNED.

### src/components/DayBadgeIcon.vue
Purpose: badge icon for a day tier (max, star, shine, crown).
Used by: ActivityStreak.vue, HomeDashboard.vue.
Key parts: props `kind, size` (L14).
Data: lib/dashboard.ts supplies the kind.
Notes: none.

### src/components/ExamCram.vue
Purpose: N3 quick-cram cards: pill lists, mini quiz per block, keigo table.
Used by: n3-acil/index.vue (also n3-acil/glance.ts via word match only).
Key parts: types `Pill, Q, Block` (L16-18); keyword data `★` titles (L40, L53, L66, L79, L92); `build` (L217); `start` (L232); .
Data: inline cram data (no separate file).
Notes: EMOJI: `🔥` (L255), `⚠` (L267), `★` in titles (L40-92). PERSONAL: "Senin zayıfların" (your weaknesses) at L40, L53, L66. KEIGO: moved out. NO-LEARNED: learning section with no learned toggle. Own font sizes (2 hits).
- Icons sit on `.icon-plate` (tone plate, control radius); tappable rows/cards use `.tap`.

### src/components/ExampleSentence.vue
Purpose: one example line: Japanese, meaning, romaji, tag.
Used by: guide/GuideBlocks.vue, n4/13-15/index.vue.
Key parts: props `jp, meaning, romaji, tag` (L12).
Data: none.
Notes: uses RevealText for meaning.

### src/components/FloatingTabs.vue
Purpose: floating bottom tab bar (mobile) with keyboard navigation.
Used by: StudyHeader.vue, StudyTabs.vue.
Key parts: props `tabs, label, panel` (L29); `icon` map (L52); `select` (L65); `onKey` (L75); hover `text-ink-soft hover:text-ink` (L117).
Data: none.
Notes: shadow `rgb(0 0 0 / 0.35)` (L141) is shadow, not a fill. Hover is text colour only.

### src/components/GlowNumber.vue
Purpose: headline number that counts up (rei-kit CountUp), one colour, no shimmer.
Used by: HomeDashboard.vue.
Key parts: props `value, suffix, tone, decimals, locale`; `--num-base` colour.
Data: none.
Notes: none.

### src/components/guide/GuideBlocks.vue
Purpose: renders guide content blocks (text, example, box, header with an icon).
Used by: guide/GuidePage.vue.
Key parts: props `blocks: Block[]` (L6); `AppIcon` for block icons (L24).
Data: block types from guide/types.ts.
Notes: uses ExampleSentence and AppIcon. Own font sizes (6 hits).
- Icons sit on `.icon-plate` (tone plate, control radius); tappable rows/cards use `.tap`.

### src/components/guide/GuidePage.vue
Purpose: full grammar guide page: sections, jump links with icons, learned stamp, quiz per section.
Used by: n4/index.vue, n5/index.vue.
Key parts: props `data: GuideData` (L15); `build` (L42); `open` (L46); toc links with `AppIcon :name="l.icon"` (L66); `LearnedStamp` per section.
Data: GuideData from guide/types.ts.
Notes: uses LearnedStamp, MasteryQuiz, PagerNav, AppIcon. Own font sizes (9 hits).
- Icons sit on `.icon-plate` (tone plate, control radius); tappable rows/cards use `.tap`.

### src/components/guide/types.ts
Purpose: types for guide blocks and page data.
Used by: GuideBlocks.vue, GuidePage.vue, n4/index.vue, n5/index.vue.
Key parts: `Block` (L2; `header` block has `icon`, L3); `GuideData` (L13); toc entries `{ id, icon, label }` (L15).
Data: type-only.

### src/components/ThemePicker.vue
Purpose: the app's one look: rei-kit material (soft / quiet / glass, `SegmentedControl`) and palette (`PALETTES`, four-colour rounded squares; menu 2 columns with names, footer one row of ten squares across the width). Stored by rei-kit; index.html applies them before first paint.
Used by: SiteLayout.vue menu (full), SiteFooter.vue (`palettes-only`, own row above the mail line, 44px-tall targets).
Key parts: props `palettesOnly`, `lang`; `shownMaterial` (brutal not offered).

### src/components/HomeHeading.vue
Purpose: the one home section heading: spaced lead + title on the left, two vertical kanji on the right at the same height, fixed margins.
Used by: pages/index.vue (勉強), HomeDashboard.vue (進歩).
Key parts: props `lead`, `title`, `kanji`, `level` (1 → h1, 2 → h2).

### src/components/HomeDashboard.vue
Purpose: home screen: today card, four stat tiles (2×2) with a tall "continue" tile on the right, the review panel ("Tekrar etmen gerekenler") in two columns, closed by default, and the activity grid.
Used by: index.vue (home, `#tiles` slot).
Key parts: `emit('summary')` (L26); `S` strings (L28–41); `EXTRA_NAME` (L59); `refresh` (L67); `count` (L82); `chips` (L90); `weakOpen` (L113, closed by default); `weakCols` (L115, two columns with a stagger); `askResume` (L131); `askWeak` (L141); `tint` (L146); template: stats 2×2 with `stat-cell` (L163–193), continue tile `resume-tile` (L205–236, `is-empty` state L238), today card (L252), weak section (header `tap`, negative `icon-plate tap-ico`). Continue tile: Play plate, "Devam et", `resumeLine` ("N5 Gramer testinde %70"; the title alone at 0%). Today card compact: one header line, two equal label/number cells, chips. Stat icons are 0.78em (number height). `<HomeHeading kanji="進歩">` above the stats.
Data: reads the summary from lib/dashboard.ts.
Notes:
- EMOJI: none.
- PERSONAL: none. Review panel wording is generic.
- Hover: `.resume-tile:hover` (L418) and `button.weak-chip:hover/active` (L468–475) change translate and border only.
- Own font sizes (18 hits).

### src/components/JlptExam.vue
Purpose: timed or practice JLPT section exam: intro, sitting, result, review.
Used by: n3-final/index.vue.
Key parts: props (L34); `begin` (L214); `save` (L197); `load` (L184); `go` (L238); `trySubmit` (L253); result rows (L141-146).
Data: storage key `nihongo-exam:${examId}:${section.id}` (L168).
Notes: exam type (timer), so not a learning section. Own font sizes `text-[15px]` (L337, L340, L448, L539, L555, L570); also `text-[15px]` on review.

### src/components/JpText.vue
Purpose: renders Japanese text with furigana notation.
Used by: ~18 files (textbook/TextbookLesson, JlptExam, ReadingLesson, chukyu/*, ListeningLesson, ExampleSentence, chukyu1/index, matsuya, kanji-n3-book, n3-kelime, n3-acil, n3-final, is-sinavi, n4/13-15 and chukyu1/lib.ts).
Key parts: props `text, as` (L10); `html` via notation (L11).
Data: none.
Notes: central JP renderer; keep.

### src/components/kanji/KanjiLearnCard.vue
Purpose: one kanji card with on/kun readings, meaning, words, learned toggle.
Used by: pages/kanji-book-2/index.vue.
Key parts: export `LearnWord` (L13); props (L20); emit `toggle` (L33); `sealDot` (L36).
Data: learned state passed in as prop.
Notes: uses StampToggle. Kanji glyph text-6xl (L67).

### src/components/kanji/Kb2Plan.vue
Purpose: study plan panel for kanji book 2.
Used by: pages/kanji-book-2/index.vue.
Key parts: props `open` (L5).
Data: none.
Notes: 1 own px font hit.

### src/components/LearnedStamp.vue
Purpose: "learned" toggle for a learning section, logs to the home counter.
Used by: textbook/TextbookLesson.vue, guide/GuidePage.vue, ReadingLesson.vue, ListeningLesson.vue, matsuya, n3-kelime, n3-acil, n3-final, is-sinavi, n4/13-15 pages.
Key parts: props `sectionId, label` (L15); `pagePath` (L17); `learnedKey` (L26); `read` (L29); `toggle` (L39).
Data: `learnedKey(path, id)` via lib/learned.ts; logs once.
Notes: the approved toggle. Default label is Turkish.

### src/components/LeaveTestSheet.vue
Purpose: confirm sheet before leaving a running test.
Used by: MasteryQuiz.vue, chukyu/TypedQuiz.vue, chukyu1/index.vue, kanji-book-2/index.vue, radikaller/index.vue.
Key parts: props `open` (L13); emit `leave, stay` (L14); `model` (L17).
Data: none.
Notes: own font sizes (1 hit).

### src/components/AppTour.vue
Purpose: first-visit home tour, 9 steps (~45 s): welcome + language, menu, language/theme, backup and sync, surface, colours, today tiles, progress, ideas (mail). Lights an element with `data-tour="<target>"`, frosts the rest (blur + palette dot mosaic, even-odd clip-path hole), card follows below/above. Next/back/skip, arrows, Escape.
Used by: SiteLayout.vue (`tourOn`, first visit on home, key `nihongo-tour:seen` device-only; menu "Kısa tanıtımı izle" replays).
Key parts: `STEPS`; `track` (rAF, eased box); `frostClip`; `cardTop`; `go` (emits `menu` to open/close the settings menu, scrolls target); `write` (footer mailto).
Targets: menu, look, sync (SiteLayout); surface, colors (ThemePicker, menu copy only); today (index.vue nav); progress (HomeDashboard stats grid); contact (SiteFooter mail row).

### src/components/DotField.vue
Purpose: halftone tile background (canvas): lower `level` inked, pointer swells nearby dots, `splash()` sends a shock wave, `active` inks it all. Follows the rei-kit material (quiet square dots, soft round, glass glowing) and palette via main.css `.df-host` / `--df-dot`; re-reads on theme change. Draws only while moving; pauses off screen, under `inert` or `data-drop="wait"` (`napped`); still for reduced motion.
Used by: HomeDashboard.vue, pages/index.vue.
Key parts: props `level`/`seed`/`active`; `LOOKS` per material; `draw`; `splash` (exposed); `onDown`/`onUp` (touch = hover + wave).
Data: none.

### src/components/ListeningLesson.vue
Purpose: listening (chōkai) lesson: intro, pictures, options, text, quiz per item.
Used by: pages/kanji-n3-book/index.vue.
Key parts: props `part` (L24); `page` (L26); `picks` (L27); `solved` (L42); `score` (L43); `line` (L46).
Data: state in memory only.
Notes: own font sizes `text-[17px]` (L55, L62, L187) and `text-[15px]`; many text-sm hits (9 px hits total). Uses LearnedStamp and PagerNav, RevealText.

### src/components/MasteryQuiz.vue
Purpose: the one quiz engine (mastery algorithm, streaks, history, results).
Used by: textbook/TextbookLesson.vue, guide/GuidePage.vue, ExamCram.vue, chukyu1/index.vue, matsuya, n3-kelime, kanji-book-2, radikaller, n3-final, is-sinavi, n4/13-15 pages, chukyu1/content.ts.
Key parts: `Question` re-export (L16); props `pool, build, storageKey, label` (L36); emit `finish` (L43); `start` (L96); `persist` (L105); `resume` (L125); `finish` (L149); `restart` (L169); `pick` (L179); `quake`/`buzz` (L207–218); `heat`/`fire` (L80–82); streak tier chips with lucide `Flame` (L279–283, L365).
Data: storage via `storageKey`; attempts list; engine in `@/engine/mastery`.
Notes: no emoji now; icons are lucide (`Check`, `CircleX`, `Flame`, `History`, `Lightbulb`, `PartyPopper`, `X`). Dark toast `bg-ink` (L302, click-free, not hover). 23 font-size hits. Uses LeaveTestSheet, MissList, QuizHistory, QuizResults.

### src/components/MentorNote.vue
Purpose: home "mentor" note: a short greeting and a next-step suggestion, generic for any learner, dismissable.
Used by: pages/index.vue L6, L215.
Key parts: props `sum, tr` (L22); `SEEN` storage key `nihongo-mentor:seen` (L23); `STAY` 9000 ms (L25); `run` (L33); `hold` (L38, pauses while pressed); `close` (L62); `greeting` (L68); `notes` (L77).
Data: from the home summary; `nihongo-mentor:seen` in localStorage.
Notes: no emoji; no personal text. Own font sizes (4 hits).

### src/components/MissList.vue
Purpose: nested list of missed questions with bar widths.
Used by: MasteryQuiz.vue, QuizHistory.vue, chukyu/TypedQuiz.vue.
Key parts: props `groups, depth` (L10); `width` (L11).
Data: none.
Notes: own font sizes (text-xl / text-lg, L21).

### src/components/PagerNav.vue
Purpose: prev/next pager with counter, sticky at the bottom of paged topics.
Used by: textbook/TextbookLesson.vue, guide/GuidePage.vue, ReadingLesson.vue, ListeningLesson.vue, matsuya, kanji-book-2, radikaller, n4/13-15.
Key parts: root `nav.pager-nav` (L30, sticky bottom-7, z-10); props `count, label` (L12); `index` model (L13); `go` (L16); `onKey` (L19).
Data: none.
Notes: `.pager-nav` offsets `.to-top` in main.css (L1326). Own font size `text-sm` counter (L32).

### src/components/QuizHistory.vue
Purpose: quiz history panel: last score, averages, trend, worst items, all runs.
Used by: MasteryQuiz.vue, pages kanji-book-2, radikaller, n3-final.
Key parts: props `storageKey` (L14); `runs` (L31); `worst` (L33); `avg` (L36); `reset` (L52).
Data: storage via `storageKey` (loadHistory).
Notes: own font sizes `text-[11px]` (L81), `text-[15px]` (L60).

### src/components/QuizResults.vue
Purpose: results view after a test: score, delta vs previous run, bars, diff sections.
Used by: MasteryQuiz.vue, chukyu/TypedQuiz.vue.
Key parts: props `history, current` (L15); `grade` (L45); `shown` (L53); `sections` (L70); `confetti` (L77); lucide `Check` for the chip mark (L4).
Data: Attempt type from quiz-store.
Notes: no emoji (chip mark is the lucide icon now). Own font sizes (6 hits).

### src/components/radikaller/ScorePills.vue
Purpose: small score pills row.
Used by: pages/radikaller/index.vue.
Key parts: props (L5).
Data: none.
Notes: no own px font hits.

### src/components/ReadingLesson.vue
Purpose: reading (dokkai) lesson: passages, questions, learned toggle.
Used by: pages/kanji-n3-book/index.vue.
Key parts: props `groups, how, learnId` (L19); `page` (L25); `answered` (L28); `unmark` (L29).
Data: `learnId` used for learned key.
Notes: uses LearnedStamp, PagerNav, RevealText, RevealAll. Own font sizes `text-[15px]` (L36, L48, L77).
- Icons sit on `.icon-plate` (tone plate, control radius); tappable rows/cards use `.tap`.

### src/components/ResumePrompt.vue
Purpose: "continue where you left off" bar.
Used by: kanji-book-2/index.vue, radikaller/index.vue.
Key parts: props `label` (L5); emit `go, dismiss` (L6).
Data: none.
Notes: own px in class (1 hit).

### src/components/RevealAll.vue
Purpose: one button to reveal all hidden answers.
Used by: textbook/TextbookLesson.vue, ReadingLesson.vue.
Key parts: `L` label fn (L14); hover `hover:bg-primary/10` (L25, primary tint, not dark).
Data: none.
Notes: none.

### src/components/RevealText.vue
Purpose: tap-to-reveal text (hidden answers).
Used by: textbook/TextbookLesson, JlptExam, ReadingLesson, ListeningLesson, ExampleSentence, kanji/KanjiLearnCard, chukyu1/index, matsuya, n3-kelime, radikaller, n3-acil, n3-final.
Key parts: props `text` (L14); `opened` (L17); `veiled` (L20).
Data: global hide-answers setting.
Notes: none.

### src/components/SiteFooter.vue
Purpose: footer: about (general tagline), links, credit (Ramazan Doğan ♥ → LinkedIn, rei-kit ile yapıldı ↗), hairline between links and credit, the ten palette squares in a full-width row, a rule, then mailto with a ready subject/body built only on the client, back-to-top. Logo does not wave.
Used by: SiteLayout.vue.
Key parts: `toTop` (L55); `.sf-kit:hover` translate (L176); hover rules (L292-311).
Data: none.
Notes: OWN-TYPE: `text-[13px]` / `text-[11px]` (L66, L86, L104, L107, L119, L140) and font-size in style (L169, L202, L276). Author name and email in footer (L119, L141): confirm intended. Hover rule (L296) uses primary tint, not dark.

### src/components/SiteLayout.vue
Purpose: app shell: header, menu (language, theme, furigana, answers, backup, ThemePicker; tiles use `tap tap-tint` + `icon-plate`), floating tabs, back logic, back-to-top.
Used by: index.vue, chukyu1, business-nihongo, matsuya, blue-book, kanji-n3-book, n3-kelime, kanji-book-2, radikaller, n3-acil, n3-final, is-sinavi, n4/index, n4/13-15, n5/index.
Key parts: props (L27); `goUp` (L41, uses `router.back()` when the step up is where we came from, so scroll and the home sheet come back); `back` (L59); `onDocPointer` (L75); `setTheme` (L108); `nextLang` (L135); `openBackup` (L149); reminder and sync tip (L154–185); `BackToTop` import (L15) and render (L362, `v-if="!playing"`); the page wrapper `PageContainer` with `:class="{ 'study-type': page.path !== '/' }"` (L330).
Data: settings in storage (theme, lang, furigana, hideAnswers).
Notes: `.study-type` is the class that puts every study page on the shared reading scale (main.css L1337). Own font sizes `text-[11px]` in the menu (about 16 hits).

### src/components/StampSeal.vue
Purpose: seal (hanko) stamp shown when a section is checked.
Used by: chukyu/RolePlay.vue, StampToggle.vue, chukyu1/index.vue.
Key parts: props `checked, glyph, size` (L14); `pressed` (L20).
Data: none.
Notes: none.

### src/components/StampToggle.vue
Purpose: checkbox-like stamp button, 44px target.
Used by: LearnedStamp.vue, kanji/KanjiLearnCard.vue, matsuya, n3-kelime, kanji-book-2, radikaller.
Key parts: props (L7); emit `toggle` (L17); `toggle` (L19).
Data: none.
Notes: none.

### src/components/StartTestSheet.vue
Purpose: start-test sheet (choose mode, begin).
Used by: HomeDashboard.vue.
Key parts: props (L14); emit `close` (L24); `go` (L32).
Data: none.
Notes: none.

### src/components/StudyHeader.vue
Purpose: study page header: title, sub, back, tabs, info popover.
Used by: textbook/TextbookLesson.vue, textbook/CoursePage.vue, ExamCram.vue, chukyu1, matsuya, kanji-n3-book, n3-kelime, kanji-book-2, radikaller, is-sinavi pages.
Key parts: props `title, sub, tabs` (L19); emit `back` (L21); `infoOpen` (L27); `onDocPointer` (L29).
Data: none.
Notes: dark popover `bg-ink text-canvas` (L65, on click, not hover). Own font sizes `text-[13px]` (L65).

### src/components/StudyPlan.vue
Purpose: study plan panel for radikaller.
Used by: pages/radikaller/index.vue.
Key parts: props `open` (L5).
Data: none.
Notes: own font sizes `text-[15px]` (L14).

### src/components/StudyTabs.vue
Purpose: tab set for study pages (wraps FloatingTabs).
Used by: n3-kelime, n3-acil, n3-final pages.
Key parts: props `tabs, label, panel` (L8).
Data: none.
Notes: none.

### src/components/textbook/CoursePage.vue
Purpose: course page: unit list, lesson list, done state, opens TextbookLesson.
Used by: pages/business-nihongo/index.vue, pages/blue-book/index.vue.
Key parts: props `lessons, hero, lead, units` (L28); `pick` (L61); `back` (L65); `done` (L88); `stamped` (L81).
Data: lesson done state from learned keys.
Notes: NO change needed for business-nihongo; keigo belongs here. Uses StudyHeader.

### src/components/textbook/TextbookLesson.vue
Purpose: one lesson: read, grammar, words, practice, test tabs.
Used by: textbook/CoursePage.vue.
Key parts: props `lesson` (L26); emit `back` (L27); `tab` (L31); `buildWord` (L60); `buildQuiz` (L76); `quizPool` (L75).
Data: lesson data from textbook/types.ts.
Notes: uses MasteryQuiz, LearnedStamp, PagerNav, RevealAll, JpText. Own font sizes (10 hits).

### src/components/textbook/types.ts
Purpose: lesson data types.
Used by: textbook/CoursePage.vue, textbook/TextbookLesson.vue.
Key parts: `Reading` (L8), `GrammarPoint` (L18), `PhraseBox` (L28), `Exercise` (L33), `QuizItem` (L43), `Lesson` (L50).
Data: type-only.
Notes: none.

## Lib, styles, shell

Scope: `src/lib/`, `src/assets/main.css`, `index.html`, `vite.config.ts`, `package.json` scripts, `public/` (file list only). Line numbers are from the current tree.

### src/lib (modules; tests noted per module)

### src/lib/page.ts
Purpose: per-page context (path, title, learned keys) provided to pages.
Used by: 35 files (pages and components, most common lib import).
Key parts: `usePage(path)` L46, `usePageContext()` L104, `PageContext` L8.
Data: none.
Notes: no test file.

### src/lib/ruby.ts
Purpose: furigana notation helpers (ruby markup, plain text).
Used by: 28 files.
Key parts: `notation()` L11, `rubyWord()` L19, `plain()` L24.
Data: none.
Notes: no test file.

### src/lib/quiz-store.ts
Purpose: localStorage persistence for quiz runs, attempt history, miss grouping, safe markup check.
Used by: 16 files (MasteryQuiz, history, results).
Key parts: `read()` L68, `write()` L78, `storageError` L77, `safeMarkup()` L98, `loadRun()` L164, `saveRun()` L173, `loadHistory()` L175, `addAttempt()` L181, `HISTORY_CAP`=50 L180, `accuracy()` L189, `groupMisses()` L198, `mostMissed()` L218, `diffRuns()` L233.
Data: run and history keys (`RUN()`, `HISTORY()`).
Notes: tests: quiz-store.test.ts.

### src/lib/scroll.ts
Purpose: scroll-to-top helper (back-to-top button).
Used by: 13 files.
Key parts: `toTop()` L2.
Data: none. Notes: no test file.

### src/lib/sync.ts
Purpose: cloud sync of progress via a sync code (probe, connect, disconnect, merge or cloud mode).
Used by: 12 files (SiteLayout, backup UI).
Key parts: `MIN_CODE` L13, `syncCode` L93, `syncStatus` L94, `syncNow()` L124, `requestSync()` L144, `bootSync()` L157, `hasLocalProgress()` L167, `probe()` L171, `connect()` L181, `disconnect()` L193.
Data: network sync endpoint; local progress keys.
Notes: no test file.

### src/lib/study-log.ts
Purpose: daily study log: sessions and four outside-study counters per day (Monoxer, reading, listening, watching).
Used by: 9 files (home dashboard, activity streak, chukyu1 and others that log sessions).
Key parts: `STUDY_LOG` key (L12); `Session` (L14); `Extra` type (L26, `'monoxer' | 'reading' | 'listening' | 'watching'`); `EXTRAS` (L28, four kinds); `EXTRA_MAX` = 20 (L30); `clampCount` (L78); `readLog()` (L49); `logSession()` (L67); `extrasOf()` (L85); `setCount()` (L96); `setMonoxer()` (L108); `MONOXER_WEIGHT` = 3 (L114); `diaryCount()` (L116).
Data: localStorage `nihongo-studylog` (DayLog per date key; `extras` has `watching`).
Notes: no test file.
- Every write calls `requestSync()` (extras, learned sessions reach the cloud copy).

### src/lib/test-route.ts
Purpose: test-page route guard: leave-confirmation while a quiz runs.
Used by: 6 files.
Key parts: `useTestRoute()` L12, `providePageLeaveGuard()` L95, `useQuizLeaveGuard()` L106, `askBeforeLeaving()` L162.
Data: none. Notes: no test file.

### src/lib/shuffle.ts
Purpose: array shuffle.
Used by: 5 files. Key parts: `shuffle()` L1. Notes: no test file.

### src/lib/exam-types.ts
Purpose: TypeScript types for exam data (questions, script lines, groups, sections).
Used by: 5 files. Key parts: `ExamQuestion` L7, `ScriptLine` L22, `ExamGroup` L28, `ExamSection` L38, `Exam` L47.
Data: types only. Notes: no test file.

### src/lib/prefs.ts
Purpose: user preferences refs (language, furigana on/off, hide answers) and load. No stored language: Turkish for a `tr` browser, English otherwise.
Used by: 4 files. Key parts: `lang` L14, `furigana` L15, `hideAnswers` L16, `loadPrefs()` L36.
Data: localStorage prefs. Notes: no test file.

### src/lib/learned.ts
Purpose: "learned" toggle keys and once-only logging so home counts it.
Used by: 4 files (LearnedStamp, StampToggle, home).
Key parts: `learnedKey()` L4 (`nihongo-learned:${path}:${id}`), `logLearnedOnce()` L11.
Data: localStorage `nihongo-learned:*`. Notes: tests: learned.test.ts.

### src/lib/jlpt.ts
Purpose: builds JLPT-style vocabulary questions (reading, spelling, meaning) and distractor options.
Used by: 4 files (JlptExam, exam pages).
Key parts: `Vocab` L14, `readingSlips()` L31, `readingOptions()` L59, `spellingOptions()` L72, `hasKanji()` L89, `KIND_LABEL` L92, `jlptQuestion()` L112.
Data: none. Notes: no test file.

### src/lib/dashboard.ts
Purpose: home dashboard math: points, badges, place lookup, group progress, weak items, streak, today summary.
Used by: HomeDashboard, ActivityStreak, pages/index.vue, `src/site.ts` (type use).
Key parts: `POINTS` (L24; `watching: 3` L32); `extrasPoints` (L36); `dayPoints` (L48); `pointsLevel` (L52); `PERFECT_POINTS` = 15 (L64); `badgeOf` (L71, two of four extras → star); `placeOf` (L86); `TEST_TOTALS` (L119); `groupProgress` (L144); `weakItems` (L179, top 4); `streakOf` (L218); `Summary` (L252) with `learnedTotal` (L265); `summarize` (L280; `learnedTotal` counted L377–384, returned L437); `EXAM_SHORT` (L446); `examShort` (L456).
Data: reads quiz-store and study-log keys.
Notes: `learnedTotal` is the count of learned sections, shown on home. Test: dashboard.test.ts.

### src/lib/radikal-sets.ts
Purpose: deterministic mixed sets for radical/kanji practice; band thresholds.
Used by: 3 files. Key parts: `hash()` L2, `groupsOf()` L12, `mixedSets()` L24, `band()` L38 (strong ≥90, good ≥85, pass ≥75), `coverSets()` L45, `tallyMisses()` L71.
Data: none. Notes: tests: radikal-sets.test.ts.

### src/lib/kanji-similar.ts
Purpose: lookup of visually similar kanji for distractors.
Used by: 3 files. Key parts: `similarKanji()` L22. Notes: no test file.

### src/lib/reveal.ts
Purpose: provide/inject "reveal all" flag for hidden answers.
Used by: 2 files. Key parts: `provideRevealAll()` L9, `useRevealAll()` L14. Notes: no test file.

### src/lib/drop-in.ts
Purpose: sections fall in top to bottom after the boot screen, then as they scroll into view. State in `data-drop` (`wait` / `in` / `fade`), CSS in main.css. Targets: direct children of the root, or the `data-drop` sections a child marks (home).
Used by: SiteLayout.vue (content and footer); main.ts `markBooted()`; DotField waits while its section is `wait`.

### src/lib/paged.ts
Purpose: paging over id lists with aliases.
Used by: 2 files. Key parts: `usePaged()` L14. Notes: no test file.

### src/lib/nav-direction.ts
Purpose: forward/back navigation direction for route transitions.
Used by: 2 files (main.ts, SiteLayout). Key parts: `navDir` L11, `markBack()` L17, `installNavDirection()` L21. Notes: no test file.

### src/lib/backup.ts
Purpose: progress backup file: collect, validate, preview, merge or replace import, undo.
Used by: 2 files (BackupSheet, transfer).
Key parts: `BACKUP_FORMAT` L13, `BACKUP_VERSION`=1 L14, `collect()` L59, `markExported()` L65, `needsBackup()` L84, `parseBackup()` L111, `mergeHistory()` L175, `applyBackup()` L186, `undoImport()` L229.
Data: all progress localStorage keys; file size cap in parse.
Notes: tests: backup.test.ts.
- Merge (sync and import): histories unioned, newer run kept, every other progress key joined by `mergeProgress` (lists union, numbers max, flags or, objects key by key; idempotent). Settings (`SETTINGS`, `nihongo-left:*`, `nihongo-mentor:*`, `nihongo-home:*`, `*:day`) stay this device's.

### src/lib/transfer.ts
Purpose: move progress to the new site via URL fragment (encode/decode, one-time import).
Used by: 1 file (grep before editing; entry point or layout).
Key parts: `TRANSFER_KEY` L20, `MAX_PAYLOAD` L22, `OLD_SITE` L25 (old GitHub Pages host), `readTransferHash()` L35, `encodeTransfer()` L66, `decodeTransfer()` L74, `importTransfer()` L87, `takeTransferFromUrl()` L106, `showTransferNotice()` L126.
Data: URL fragment `rn-transfer`.
Notes: tests: transfer.test.ts.

### src/lib/i18n.ts
Purpose: UI strings for tr and en; language labels and flags (zh label exists).
Used by: many components via DICT (check with grep before editing).
Key parts: `UiLang` L244, `DICT` L245, `uiLang()` L247, `LANG_LABEL` L248, `LANG_FLAG` L251 (flags are text codes, not emoji).
Data: dictionary object (251 lines).
Notes: no test file.

### src/lib/error-bar.ts
Purpose: global error banner.
Used by: 1 file (main.ts). Key parts: `showError()` L9, `installErrorBar()` L26. Notes: no test file.

### src/lib/ (test files only, listed)
Tests present: backup, dashboard, learned, quiz-store, radikal-sets, transfer, and sitemap.test.ts (no matching lib module; tests the sitemap). Not mapped further.

### src/assets/main.css (1870 lines)

Imports and frame: fonts L3–5 (Plus Jakarta Sans variable, Klee One 400/600); `@import 'tailwindcss'` L7; `@theme` breakpoints forced to 9999px L12–17 (phone frame always); `rei-kit/web.css` L19, `rei-kit/motion.css` L21, `rei-kit/shell/mobile.css` L23.

Sections (comment headers, line numbers):
- L1322–1328 `.to-top` offsets: above the floating tabs (80px) and above the PagerNav bar (104px).
- L1337 Study pages: one reading scale (`.study-type`, body 17–18px, small print 14px+; every page but home). Use these classes instead of own sizes.
- L36 Motion: one vocabulary (tokens L36–46)
- L50 Type scale: UI text and Japanese text
- L87 Furigana
- L103 Marks used by the content
- L116 Hand-written lesson HTML (n5 / n4)
- L198 Hidden answers
- L229 Test feedback (milestone flash L292)
- L406 Interaction feedback
- L455 Motion v2 (route stage L462, reduced motion L572)
- L635 The app frame
- L667 Streak heat
- L849 Answer options, learned kanji, results screen
- L1008 Stamp toggle (hanko checkbox)
- L1017 List row ticked off with a seal
- L1080 Stronger text on tints in dark mode
- L1091 Streak to 30: hanko seal banner
- L1196 Study calendar (GitHub greens, `!important`)
- L1245 Home: tile ring for finished tests
- L1254 Header and navigation
- L1321 Toasts
- L1333 Grammar app: larger text (`.bunpo-big`)
- L1337 One interaction language: `.icon-plate` (tone 16% plate, control radius), `.tap` / `.tap-ico` (hover-press tint and icon tilt), `.tap-tint`, `.ico-float`
- Dot tiles (DotField.vue): `.df-host` plate per material, `.df-canvas`, `.df-soft`; `.df-chip` (words, numbers, arrows) always on a faint word-sized frosted patch, firmer on hover/press/active; icon plates likewise
- L1474 One standard for every control
- L1490 Touch: hover vs press
- L1524 rei-kit NumberInput steppers
- L1570 In-page jump links
- L1603 Light/dark flip crossfade
- L1643 Toggle tile on
- L1656 Full-width tile (backup)
- L1699 Section tones (kanji pink)
- L1715 Sheets (rei-kit BaseSheet)
- L1809 Sheet opened from coloured block

Design tokens:
- Motion: `--motion-fast` 120ms L38, `--motion-medium` 240ms L39, `--motion-slow` 360ms L40, `--ease-out-soft` L41, `--ease-spring` L42, `--motion-enter` L44, `--motion-leave` L45, `--motion-open` L46, `--ease-in-quick` L47, `--ease-focus` L48.
- Type: `--text-caption` 0.8125rem L51, `--text-jp-body` 1.2rem L53, `--text-jp-lead` 1.45rem L55; `--font-sans` L59; `--font-jp` L61.
- Colours: `--color-ink-positive` L31, `--color-ink-warning` L32 (text-safe mixes).
- Tones (light L1701–1705, dark L1708–1712): `--tone-kanji`, `--tone-flame`, `--tone-violet`, `--tone-gold`, `--tone-teal`.
- Dark palette block: `--color-surface` L1617, `--color-muted` L1618, `--color-ink` L1620, `--color-ink-soft` L1621. Light palette vars are defined by rei-kit, not here.
- `--surface-border-color` set per state at L683, L852, L856, L885, L911.

Typography (shared study-page scale):
- `.jp` L80 (base Japanese class, `--font-jp`).
- `.bunpo-big` L1334–1339: 18px body, 20px, 21px, 23px lead, `.jp` at max(1em,21px), ruby 12px. This is the grammar-page scale; no other per-page font sizes should exist (CLAUDE.md rule).
- Notes: `.bunpo-big .text-sm` is 18px, so the study body on phones is 18px minimum for that scope; check other study pages against this.

Hover/active rules (HOVER-DARK check):
- L207 `.veiled:hover` primary 18% tint: OK.
- L417 `.press:active`, L427 `.lift:hover` (shadow only): OK.
- L1287–1306 `.back-btn:hover` and `:active`: primary/muted tint: OK.
- `.df-host`: hover/press only scale; the plate never darkens.
- L1485–1518 control hover/active, `.menu-tile:active` L1507 (primary 11% on surface): OK.
- L1537, L1541 `.rk-number-step` hover/active: primary 18% on muted: OK.
- L1565, L1594, L1640, L1666–1681 seg, jump-link, menu-tile hovers: primary tints: OK.
- Result: no hover or active rule sets a dark or ink background. Ink is used only in box-shadow (L427, L1518). No HOVER-DARK flags found in main.css.
- Note: `.gh-*` (L1201–1205) are GitHub-style greens, not hover states.

Flags: none in main.css, no emoji found (EMOJI: none).

### index.html (129 lines)
Purpose: HTML shell. Theme-colour meta L7–8 (#ffffff light, #16161d dark). Inline pre-paint script L9 (theme) and L77 (boot). Icons and manifest L69–74 (favicon.ico, favicon.svg, 32/16 png, apple-touch-icon, site.webmanifest). Body L119: `#boot` L120 (loading logo screen, aria-hidden), `#app` L126, module `/src/main.ts` L127.
Notes: the #boot styles are not in main.css; grep index.html and src for "boot" before editing.

### vite.config.ts (38 lines)
Purpose: Vite + vite-ssg config. `base` from `VITE_BASE` env L25 (default `/`). Plugins: vue L26, tailwindcss L26, `sourceSignature()` L26 (custom plugin, uses `src/signature.ts`). Build target es2020/safari14/chrome87 L28. Alias `@` → `src` L30. `ssgOptions` L32 (routes from `src/site.ts` `sitePaths`, L8).
Notes: no vitest block found in this file; tests run via package.json `test`.

### package.json scripts (L10–19)
- `dev`: vite
- `build`: run-s type-check build-only
- `build-only`: vite-ssg build, then copy dist/index.html to dist/404.html
- `preview`: vite preview
- `type-check`: vue-tsc --build
- `extract`: node scripts/extract-legacy.ts
- `test`: vitest run
- `content:validate`: node scripts/content-validate.ts
- engines: node >=22.18.0 (L21)

### public/ (files only)
apple-touch-icon.png, favicon-16.png, favicon-32.png, favicon-48.png, favicon.ico, favicon.svg, icon-192.png, icon-512.png, icon-maskable-512.png, og-image.png, robots.txt, site.webmanifest, sitemap.xml.

Flags summary: EMOJI none in lib or main.css; HOVER-DARK none; OWN-TYPE: none in lib; PERSONAL, KEIGO, DEAD, NO-LEARNED: not checked in this pass (scope is lib and styles only; `DEAD` not verified for lib exports, e.g. `reveal.ts`, `scroll.ts` have 2 and 13 importers, so not dead).

