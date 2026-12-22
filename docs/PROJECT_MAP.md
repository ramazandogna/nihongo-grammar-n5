# Project map

Index of the app for agents. Read this first (see CLAUDE.md §1), open only the files an entry points to, and update the entry after editing. Line numbers are as of 2026-12-22; re-check with grep before relying on one.

## Core, N5, N4

Scope: `src/site.ts`, `src/main.ts`, `src/pages/index.vue`, `src/pages/n5/`, `src/pages/n4/`, `src/pages/n4/13-15/`. Line numbers are as of the current `main`.

### src/site.ts
Purpose: single registry of every page (menu, head, prerender list), menu groups, brand and origin constants.
Used by: `src/pages/index.vue`, `src/lib/dashboard.ts`, `src/lib/page.ts`, `src/lib/i18n.ts` (type `Lang`), `src/lib/sitemap.test.ts`, `vite.config.ts` (`sitePaths`), `src/pages/n3-kelime/index.vue` and `data.ts` (`GROUPS`).
Key parts: `Lang` (L11), `BRAND` (L14), `SITE_ORIGIN` (L19), `Palette` (L22), `SitePage` (L34), `Group` (L53), `MenuGroup` (L55), `GROUPS` (L65), `HOME` (L89), `PAGES` (L104), `sitePaths` (L297).
Data: none.
Notes: `Palette` is exported but only used inside this file (not dead, but needs no export). Route table below.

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
Key parts: `createApp` ViteSSG export (L21); boot-screen timing (L87–99: 2200 ms, then `.is-going` 1100 ms, then `.is-done`, remove after 700 ms); `touchstart` listener for iOS `:active` (L46); `vite:preloadError` reload guard (L65).
Data: sessionStorage `nihongo-left:reloaded`.
Notes: no flags. Boot screen logic here is what makes the logo pieces leave one by one.

### src/pages/index.vue
Purpose: home menu: mentor note, dashboard, four-tile grid (Kanji, İş, Gramer under them), sheet that opens a block's pages (N3 step, then N4 and N5).
Used by: route `/` (folder `src/pages/`).
Key parts: `ORDER` (L54), `rank` (L67), `inGroup` (L68), `tileOrder` (L78), `BASE_LEVEL` (L79), `n3Pages`/`sheetPages` (L82–88), `level` (L80), `TAG` (L182), `go` (L200), `tap` (L149), `TONE`/`SHEET_TONE` (L123–134), `tileStyle` (L140), template tiles (L226–296), `BaseSheet` (L300–363), scoped styles (L367–549).
Data: imports `@/lib/dashboard` (`GroupProgress`, `Summary`) and `@/site`.
Notes:
- EMOJI: none.
- OWN-TYPE: inline sizes `text-[11px]` (L276), `text-[15px]` (L357), plus `text-3xl` (L326), `text-2xl` (L351), `text-xl`/`text-base` (L279). Scoped CSS: `.home-head-jp` 1.5rem (L372).
- DEAD: CSS `.cell-tile-ring` (L501) has no user; `--dash` set on the ring (L271) and read by no CSS.
- Learned toggle: not applicable (home is not a learning section).
- Hover: `.lc-host:hover .cell-icon` (L428) changes icon background only (OK). `.sheet-tile` hover only translates arrow (L395).

### src/pages/n5/index.vue
Purpose: N5 page; renders the shared guide from data.json.
Used by: route `/n5/` (site.ts L136). Target of home tile `ORDER`, `TAG` (index.vue L189).
Key parts: `usePage('/n5/')` (L8), `GuidePage` (L13).
Data: `./data.json` (imported, cast to `GuideData`).
Notes: no flags in the file itself. All content and learned toggles come from GuidePage (`src/components/guide/GuidePage.vue`, renders `LearnedStamp` per section).

### src/pages/n5/data.json
Shape: top-level keys `hero`, `toc`, `sections`, `quizzes`.
- `hero`: `title`, `lead`, `badge`.
- `toc`: 6 items `{label, links[]}`.
- `sections`: 50 items `{id, blocks[]}`, 351 blocks in total (block keys include `icon`, `html`, `blocks`, `tag`, `label`, `title`, `tr`).
- `quizzes`: 14 items `{n, title, sub, items[]}`; quiz items use `q`.
Size: 7406 lines, 279 KB.
Emoji (about 250 occurrences, all in content): `hero.title` (1), `hero.badge` (1), `toc[].label` (6), `toc[].links[].emoji` (51), `sections[].blocks[].icon` (48), `sections[].blocks[].html` (53 + 19 nested + 2 deeper), `sections[].blocks[].tag` (44 + 1), `sections[].blocks[].label` (24), `sections[].blocks[].title` (40 + 3), `quizzes[].title` (5), `quizzes[].items[].q` (17). Sample: 🌸 in hero, 📖 💡 🌍 ⚠️ 🎙️ often.
Notes: flags:
- EMOJI: yes, heavy (see counts above).
- PERSONAL: hero says "Kişisel Rehberim" (= "my personal guide", L1 area) and toc labels; a general-audience rename is needed.
- Font sizes: no inline px in data.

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
- KEIGO: section id `keigo` (L277, label "敬語 — Saygı dili (giriş)"; also L3196 and L940 "Kibar (keigo)"). Move to `/business-nihongo/` or remove from the N4 page (about 24 lines match 敬語/keigo/謙譲/尊敬).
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
- EMOJI: `n5/data.json` (~250 occurrences in content), `n4/data.json` (~250 occurrences). None in the Vue/TS files of this scope.
- PERSONAL: `n5/data.json` hero "Kişisel Rehberim" (L1 region) and toc labels.
- KEIGO: `n4/data.json` section `keigo` (L277 and its block at L3196) and L940; move to `/business-nihongo/`.
- OWN-TYPE: `src/pages/index.vue` (L276, L357 plus other sizes); `src/pages/n4/13-15/index.vue` (L117, L126, L149, L165, L174); `src/pages/n4/index.vue` (L29, L21, L35).
- DEAD: `src/pages/index.vue` CSS `.cell-tile-ring` (L501) and the `--dash` variable (L271).
- NO-LEARNED: none (N5 and N4 learn toggles come from GuidePage; 13-15 has its own).

## N3 pages

Folders: `src/pages/blue-book/`, `src/pages/n3-final/`, `src/pages/n3-acil/`, `src/pages/n3-kelime/`, `src/pages/kanji-n3-book/`.
Routes come from `src/site.ts` (blue-book L175, n3-kelime L189, n3-acil L202, n3-final L216, kanji-n3-book L231).
Mapped by reading the files listed below and grepping importers. No source file was edited.

### Flag summary

- PERSONAL: `n3-final/data/analysis.json` (whole file), `n3-final/data/grammar.json` `weak: true` (9 entries), `n3-acil/glance.ts` L7, L15, L23 ("Senin zayıfların 1/2/3"), plus the "Zayıf" wording in `n3-final/index.vue`.
- KEIGO: `blue-book/data.ts` L2153–2257 (4課-1 お・ご〜です, 尊敬語) and the rest of 4課 (L2258–2556); `n3-acil/glance.ts` L103–117 (section 7 keigo); `n3-final/data/diagnostic.json` L312–341 (敬語 group); `n3-final/data/strategy.json` L111; `n3-final/data/plan.json` day 4 title.
- EMOJI: `n3-kelime/data.ts` (91 `emoji` fields) and the UI that renders them; `n3-kelime/index.vue` L25, L97, L161, L201, L211, L223, L258, L267, L277 (💡); `n3-acil/glance.ts` ★ in group titles; `blue-book/data.ts` ★ level stars (about 40 lines, e.g. `N2 ★★★`).
- NO-LEARNED: `kanji-n3-book/index.vue` L97 (listening has no `learn-id`); `n3-kelime/index.vue` per-word öğrendim (L281) does not call `logLearnedOnce`.
- OWN-TYPE: every page (font sizes listed per file below).
- DEAD: `kanji-n3-book/data.json` (no importer); unused fields in `n3-final/final.ts` (`Grammar.sheet` L27, `Sheet.items` L31) and `analysis.json` (`materials`, `missing`, `keyIssues`).

---

### src/pages/blue-book/index.vue
Purpose: Route page for the school's blue book (できる日本語 中級), 18 lessons in units.
Used by: router (`src/site.ts` L175, path `/blue-book/`).
Key parts: default component; `usePage('/blue-book/')` L7; renders `CoursePage` with `:lessons="LESSONS"` L13, `units`, hero "青い本" L15, lead text L16 (Turkish + Japanese).
Data: `./data` (LESSONS, see next entry).
Notes: No own styles. Learning toggle is inside `CoursePage` (not opened here); verify it calls the learned stamp. Lead text L16 is one long line.

### src/pages/blue-book/data.ts
Purpose: The 18 lessons (units 1課–4課) with readings, grammar points and exercises.
Used by: `blue-book/index.vue` L5.
Key parts: `export const LESSONS: Lesson[]` L7. Lesson starts: 1課 L10, L185, L333, L587; 2課 L799, L987, L1113, L1224, L1338; 3課 L1704, L1821, L1966, L2063; 4課 L2153, L2258, L2377, L2478, L2556.
Data: 2633 lines, 18 lessons. One lesson = `{ id, title, sub, goals[], readings[], grammar[], exercises[] }`. A reading is `{ title, intro, lines[{ who, jp, tr }] }`. Grammar item is `{ title, form, meaning, examples[], note? }`. Exercises use `{ q, opts, a, why, hint? }` (about 323 `title:` keys in total).
Notes:
- KEIGO: lesson 4課-1 (L2153–2257) teaches お・ご〜です and 尊敬語 (L2166, L2201); 4課-2 teaches 〜ていただきたい (L2258+, example L2310–2311). Also 召し上がって (L981). Move to `/business-nihongo/`.
- EMOJI: no emoji; ★ level stars inline as `N2 ★★★` / `N3 ★★` (about 40 lines).
- Text is in HTML-ish notation (`<b>`, `<span>`) inside strings: fine for the renderer.

### src/pages/n3-kelime/index.vue
Purpose: N3 vocabulary groups (body, feelings, adjectives) with flip-style cards, sheet details, tests.
Used by: router (`src/site.ts` L189, `/n3-kelime/`).
Key parts:
- `Tab` L23, tabs built from `GROUPS` with `g.icon` L25 (emoji in tab label).
- Learned set: `LEARNED_KEY = 'nihongo-kelime:learned'` L28; `toggleLearned` L38–49 (own localStorage, calls `requestSync`).
- `doneIn` L50; `sectionsOf` L61; `kana` L60.
- Test: `start()` L69–81 (group test or 40-question general test), `build()` L94–169 (four question types: reading L104, spelling L122, context L143, meaning L158), `label` L170.
- Template: header L191–194 (h1 `text-2xl`), group card L199–208 (`g.icon` L201 emoji, h2 `text-xl`), word cards L213–227 (`w.emoji` L223, `text-2xl` ruby L224), exam tips L231–243 (`Lightbulb` icon), `LearnedStamp` L245, group test button L246; test tab L250–261; `BaseSheet` detail L264–283 (`open.emoji` L267, `text-6xl` L267, `text-3xl` L269, 💡 L277, ↔ L279, `StampToggle` L281).
- Quiz explain L97 uses `w.emoji` and `💡 ${w.tip}`; prompt L161 `${w.emoji} ${w.tr}`; gloss text L115 and L136 uses ✗ marks in option text.
Data: `./data` (GROUPS, readingTraps, Word, Group).
Notes:
- EMOJI: `w.emoji` (91 `emoji:` fields in data.ts), `g.icon`, 💡 at L97 and L277, decorative ↔ at L279.
- NO-LEARNED (partial): group stamp `LearnedStamp` L245 exists and counts; the per-word "öğrendim" toggle L281 writes its own key and does not call `logLearnedOnce(learnedKey(...))`, so home does not count words.
- OWN-TYPE: text-6xl L267, text-5xl L201/L223, text-3xl L269, text-2xl L192/L224, text-xl L203/L232, text-lg L233/L211, text-sm.
- Title style differs from n3-acil (h1 here `text-2xl`, there `text-xl`).

### src/pages/n3-kelime/data.ts
Purpose: Word and group data for the three vocabulary groups.
Used by: `n3-kelime/index.vue` L19.
Key parts: `interface Word` L6 (`sub, w, r, tr, emoji, ex, exTr, tip?, look?, pair?`), `interface Group` L23, `export const GROUPS` L137 (ids body L139, feel L169, adj L208), sub-sections L145–146, L175–177 (labels with 😊 😞 😲), `export function readingTraps` L252.
Data: 270 lines, 3 groups, 91 words (one object per word, many lines).
Notes: EMOJI on every word (`emoji:` field: 🧠 👁️ 👂 👃 👄 🦷 🦒 💪 ✋ …) and sub labels L175–177. No personal content. Own font sizes none.

### src/pages/n3-acil/index.vue
Purpose: "Acil Durum" last-hours N3 grammar cards: "Göz at" lists all structures, "Çalış" hands over to `ExamCram`.
Used by: router (`src/site.ts` L202, `/n3-acil/`).
Key parts: `import.meta.glob('./glance.ts')` L21 (reads `GLANCE`), `total` L34, `yomi` L37 (kana reading of the sentence), tabs L39–45 (`read`, `practice`), header with `Siren` icon L49–58 (h1 `text-xl` L55), group list L62–77 (group title `h2` L64 shows `grp.title` with ★ and "Senin zayıfların"), item card L66–74 (`text-[15px]` L68, `text-xl` L67, `text-lg` L71), `LearnedStamp section-id="glance"` L79, `ExamCram` for "Çalış" L83.
Data: `./glance.ts`.
Notes:
- PERSONAL: group titles from glance.ts L7, L15, L23 ("★ Senin zayıfların 1/2/3") are displayed at L64. Remove the "Senin zayıfların" wording and the ★.
- OWN-TYPE: text-[15px] L68, text-xl L55/L67, text-lg L71, text-sm L56/L69/L72/L73.
- Stamp: "Göz at" tab has a learned stamp (L79); "Çalış" is `ExamCram` (outside, not opened).
- KEIGO: group 7 (glance.ts L103–117) is keigo/honorific forms, shown here at L64.

### src/pages/n3-acil/glance.ts
Purpose: The data for "Göz at": 14 groups, 60 items (pattern, meaning, use, example, reading, translation).
Used by: `n3-acil/index.vue` L21 (glob).
Key parts: `interface GlanceItem` L1, `GlanceGroup` L2, `export const GLANCE` L5.
Data: 130 lines, 14 groups, 60 items. Item = `{ g, meaning, use, ex, tr }`. Example strings use the site's ruby notation `{漢字|かんじ}` and `[[ ]]` for the key part.
Notes:
- PERSONAL: group titles L7, L15, L23 ("★ Senin zayıfların …"). Remove.
- KEIGO: group "7 · Edilgen / ettirgen / keigo" L103–117 (お〜になる L108, お〜する L109, 召し上がる L112, 拝見する L115).
- EMOJI: ★ in titles L7, L15, L23, L31, L40 (decorative, 5 titles). ✗ and ✓ inside text are allowed as prose.

### src/pages/n3-final/index.vue
Purpose: Five-day JLPT N3 grammar revision: Plan (with the cheat sheet), Gramer (per-entry list with priority filter), Karşılaştır (comparison sheets with mini quizzes), Strateji (solving strategies), Test (30-question diagnostic, profile, targeted practice).
Used by: router (`src/site.ts` L216, `/n3-final/`).
Key parts:
- Data loading: `import.meta.glob('./data/*.json')` L41, `get()` L42, consts L44–51 (grammar, sheets, plan, cheat, strategy, analysis, diagnostic, practice).
- Tabs L55–63: Plan, Gramer, Karşılaştır, Strateji, Test. Labels L58–62.
- Grammar filter: `prio` L67, `shownGrammar` L68–70 (`'weak'` filter = `g.weak`), filter buttons L208–213 ("Zayıf noktalarım" L210).
- Test view: `testView` L75, `profile` L91–100, `LEVEL` labels L101–106 ("Zayıf — önce bu" L103), buttons L332–337 ("Zayıflık profili" L336), profile list L353–372 (copy L355 "tek doğru cevap", weak/building), mixed drill button "Zayıf konularımdan karışık" L375–376, `JlptExam` diagnostic L348–349.
- Plan tab: analysis card L133–145 (`TriangleAlert`, "Kişisel zayıflık analizi" L135, `analysis.weaknesses` L138–144), plan day cards L146–178, cheat sheet table L180–200, `LearnedStamp section-id="plan"` L201.
- Grammar tab: entries L224–262 (weak badge L227 "zayıf"), `LearnedStamp section-id="grammar"` L263.
- Compare tab: sheet details L268–302, `MasteryQuiz` L300, `LearnedStamp section-id="compare"` L303.
- Strategy tab: L308–326, `LearnedStamp section-id="strategy"` L326.
Data: `data/*.json` (see the data entries below).
Notes:
- PERSONAL: the analysis card (L133–145), "Zayıf noktalarım" filter (L210), `weak` badge (L227), "Zayıflık profili" tab (L336, L353–372), "Zayıf konularımdan karışık" (L375–376). Remove all of them for the general audience; the profile tab can stay only if reworded to generic.
- OWN-TYPE: `text-5xl` L123 (文法 hero), `text-[15px]` L135, L138, L230, L252, L279, L310, L320; `text-lg` L237, L251, L277, L309, L319; `text-xl` L226; `text-xs` L227, L250, L361; `text-sm` many; `min-h-9`/`min-h-10` L217/L340 (button heights differ).
- NO-LEARNED: none; Plan, Gramer, Karşılaştır, Strateji all stamp. Test tab is not a learning section.
- Hard-coded Turkish copy throughout (uses `JpText`, `RevealText`, `notation`).

### src/pages/n3-final/final.ts
Purpose: Shared types for the N3 data, diagnostic scoring, and the mastery rule.
Used by: `n3-final/index.vue` L20–31; `n3-final/final.test.ts` L2.
Key parts: interfaces `MiniQ` L5, `Grammar` L11 (`weak?` L16, `sheet?` L27), `Sheet` L29 (`items` L31 unused), `Plan` L40, `Cheat` L53, `Strategy` L56, `Analysis` L67 (`materials`, `missing`, `keyIssues` unused in UI), `PracticeQ` L73; `EXAM_ID = 'n3final'` L78; `examTopicScores` L81–98; `safeStorage` L99–105; `mastery` L111–116 (diag 100 + drill ≥85 = mastered; diag <60 or drill <75 = weak).
Notes: `final.ts` header comment L4 says "Turkish text"; `weak` type L16 is the personal flag. Unused fields: `Grammar.sheet` L27 (not rendered), `Sheet.items` L31, `Grammar.compare.with` L21.

### src/pages/n3-final/final.test.ts
Purpose: Unit test for `mastery()`.
Used by: vitest (test runner), not by the app.
Key parts: one `describe('mastery')` test, L4–12.
Notes: no flags.

### src/pages/n3-final/data/analysis.json
Purpose: Personal analysis of the author's study materials and a previous 15-question test.
Shape: `{ materials[8], missing[6], weaknesses[7], keyIssues[4] }`, 7325 bytes. `materials[]` items `{ file, what, readable, notes }`; `weaknesses[]` items `{ topic, evidence, advice }`.
Used by: `n3-final/index.vue` L49 only (the Plan card L133–145 reads `weaknesses` only).
Shown in UI: only `weaknesses` at `n3-final/index.vue` L133–145.
Flags:
- PERSONAL (whole file): written for one person. Line 58 records one person's previous test results; lines 2–52 list the owner's own scan file names (e.g. `ab7f477a-image.jpg`, `60109164-1000116014.pdf`) and page notes; `weaknesses` L60+; keyIssues L97+.
- COPYRIGHT-RISK: `materials` entries name scanned exam and textbook PDFs/images; the project rule says these must not go in the repo.
- DEAD: `materials`, `missing`, `keyIssues` are never rendered. Delete the file, or keep none of it.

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

### src/pages/kanji-n3-book/data.json
Purpose: Old kanji-book question set (types, 35 questions, 5 readings).
Shape: `{ types{1–5}, questions[35], readings[5] }`, 51 KB. Question = `{ m, s, o[], a, w, r, mean[], p[], tip[], tr }`.
Used by: nothing. grep finds no import of `kanji-n3-book/data.json`.
Flags: DEAD (delete). Emoji: `↔` x3 only.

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

Flag summary: EMOJI in matsuya, is-sinavi, chukyu1 (data). NO-LEARNED in chukyu1 learn tab and matsuya word toggle. OWN-TYPE in all six pages. PERSONAL in chukyu1 and matsuya. KEIGO in matsuya, is-sinavi, chukyu1. DEAD candidates in lib/content/prep exports.

### src/pages/radikaller/index.vue
Purpose: Radical (部首) study page: learn cards per radical, tests, progress and top-miss lists. Route /radikaller/.
Used by: site.ts L257.
Key parts: setup L59 usePage, L62-68 meaning/position helpers, L69 U (UI strings TR/EN), L170 radicals = data, L173 vocab build, L202 tab ref (learn/tests), L203 tabs, L231 prepSet, L248 prepTests, template: learn tab L1005, tests tab L1122, h2 progress L1191, review L1219, top kanji L1244, top radicals L1264. Learned: L492 logLearnedOnce(learnedKey('/radikaller/', id)). StampToggle at L889, L951, L1066. MasteryQuiz via prepTests.
Data: imports ./data.json (radicals), ./guide, ./guide-en. Storage via lib/quiz-store (runs, history).
Notes: uses MasteryQuiz, LearnedStamp-style StampToggle, ScorePills (components/radikaller). OWN-TYPE: text-[15px] (6 places) plus own 400px/0.5em. No EMOJI, no PERSONAL, no KEIGO.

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
Purpose: Kanji Book 2 study page: 18 units, grouped into blocks, learn cards, unit/block/mix tests, progress and top-miss lists. Route /kanji-book-2/.
Used by: site.ts L244.
Key parts: L42 usePage, L50 units, L52 all (flatten), L61-66 blocks/closesBlock, L75 readingUsed, L85 similar, L92 tab ref, L93 tabs, L99 reading ref, L111-127 unitTest/blockTest/mixTests/allTests, template learn tab L637, tests tab L735, MasteryQuiz L439, h2 progress L806, review L834, top kanji L859 (Turkish text hard-coded, not i18n). logLearnedOnce L303 (learnedKey '/kanji-book-2/'). StampToggle L575, L687. KanjiLearnCard and Kb2Plan components imported (L15-16).
Data: ./data.json.
Notes: OWN-TYPE: text-[15px] (4 places). No EMOJI, KEIGO, PERSONAL. Storage keys kb2:<test id>.

### src/pages/kanji-book-2/data.json
Purpose: 18 kanji units.
Used by: kanji-book-2/index.vue L26.
Data: array[18] of { title, tr, kanji[12] }. Each kanji has the character (k), on/kun readings and words w[]. 61,054 bytes, 4,520 lines.
Notes: no emoji.

### src/pages/matsuya/index.vue
Purpose: Restaurant work-Japanese study (Matsuya style counter): word categories, scenes, slips, learn toggles, tests. Route /matsuya/.
Used by: site.ts L270.
Key parts: L28 SLIPS (ONLINE_SLIPS + BASE_SLIPS), L39 usePage, L42-45 source/all/cats/idsOf, L48-49 TALK=-2 and SLIP=-3, L50 cat ref, L53 view ref ('learn'|'test'), L54 tabs, L64 open(), L70 LEARNED key 'nihongo-matsuya:learned', L94 toggleLearned, L107 learnedIn, L117 pool, L128 build(). Template: LearnedStamp L258 (scenes), L292 (slips), L329 (categories); StampToggle L319 (words); section h1/cards L152, L178, L192.
Data: ./data.json, ./menu.ts, ./work.ts.
Notes:
- NO-LEARNED (partial): word toggle L94 writes its own localStorage key and does not call logLearnedOnce, so home does not count these word stamps. Section stamps use LearnedStamp, which does log.
- OWN-TYPE: text-[15px] (7), text-[17px] (1).
- KEIGO: the whole page is restaurant keigo (menu, customer phrases, slips). Move to /business-nihongo/ or reword as general.
- PERSONAL: work.ts L256 has a real first name in a sample line.
- EMOJI: category titles in menu.ts, work.ts and data.json (see below).

### src/pages/matsuya/menu.ts
Purpose: menu categories (kanji on the menu, food, toppings, order options) and online slips.
Used by: matsuya/index.vue L25 (MENU_CATEGORIES, ONLINE_SLIPS); imports types from work.ts L1.
Key parts: MENU_CATEGORIES L14 (WordCategory[]), ONLINE_SLIPS L146 (Slip[]).
Data: inline, 213 lines.
Notes: EMOJI in category titles: L17 (🈷️), L58 (🍛), L89 (🥚), L118 (✍️). Remove emoji and use an icon in the UI.

### src/pages/matsuya/work.ts
Purpose: staff-side vocabulary categories, scenes (dialogues), and slips.
Used by: matsuya/index.vue L26 (EXTRA_CATEGORIES, SCENES, SLIPS); menu.ts L1 (types).
Key parts: WorkWord L8, WordCategory L15, EXTRA_CATEGORIES L24, Scene L115, SCENES L126, Slip L281, SLIPS L289.
Data: inline, 373 lines. Scenes hold who/jp/tr lines.
Notes: EMOJI titles at L27 (🙇), L55 (🧂), L84 (🥗). PERSONAL at L256 (a first name in a sample line). KEIGO content throughout.

### src/pages/matsuya/data.json
Purpose: base word categories (8).
Used by: matsuya/index.vue L24.
Data: array[8] of { id, title, note, words[29] }. 20,274 bytes, 1,220 lines.
Notes: EMOJI in category titles at lines 4, 214, 312, 480, 613, 753, 977, 1145 (8 lines, one per category). Remove.

### src/pages/business-nihongo/index.vue
Purpose: Business Japanese course page (ISI 中級Ⅰ). Renders the shared CoursePage with LESSONS. Route /business-nihongo/.
Used by: site.ts L283.
Key parts: L4 CoursePage (components/textbook/CoursePage.vue), L5 LESSONS import, L8 usePage('/business-nihongo/'), L13 hero text and lead text.
Data: ./data.ts.
Notes: target page for keigo moved from other pages. No EMOJI, no own font sizes.

### src/pages/business-nihongo/data.ts
Purpose: lesson content for the business course.
Used by: business-nihongo/index.vue L5.
Current content: LESSONS (L8) has exactly 1 lesson, id '1', title '中級Ⅰ 1課 · 社内のお知らせ'. Lesson fields: id, title, sub, goals[] (4), readings[], grammar, boxes, words, exercises, quiz. Readings (L21, L61, L91, L123) cover: company notice, a conversation inviting a senior, the ISI summer party notice, and 尊敬語 / special verbs. Further sections at L135 (〜ていただく), L145 (よろしければ), L155 (〜っていうのは), L166 (ビジネス文書の表現), L226 (4. 敬語の練習 exercise), L239 (1. 予習 vocab and examples). Reading items: title, intro, lines[{who, jp, tr}], and questions/form/meaning/note/examples/items in the other sections.
Data: inline TypeScript, 268 lines. Type Lesson from components/textbook/types.
Notes: it already has keigo content (L123, L226). Add the moved keigo here. Nothing emoji. Source note at L5-7 names photos in assets/ss_data (check that no scanned material is committed, per the copyright rule).

### src/pages/is-sinavi/index.vue
Purpose: business-Japanese exam prep hub: four apps (bunpo, rp, yazili, keigo, sakubun, speech) with learn and test tabs. Route /is-sinavi/.
Used by: site.ts L106.
Key parts: L17 imports from ./prep, L18 KEY, L20-21 bunpo and sakubun data, L22 quiz pools; L31 type App; L32 APPS; L40 TESTS; L57 tabs; L61 tab (computed); L65 setId; L82 onChoiceFinish; L91 onTypedFinish; L100 rpSet; L110 kgPart. Template: MasteryQuiz L123; TypedQuiz L136; LearnedStamp L241, L271, L280, L335, L362, L372, L421, L480; keigo tab L427-480 (verbs, words, rules, convert); emoji 💡 L262, L317, L330, L360; ⚠️ L436; typographic ✓ L188.
Data: ./prep.ts, ./bunpo.ts, ./bunpo-key.ts, ./sakubun.ts, ./quiz.ts.
Notes: OWN-TYPE: text-[15px] (9), text-[16px] (1). EMOJI at L262, L317, L330, L360, L436 (💡 is a bullet-like marker, ⚠️ a decoration). KEIGO: keigo tab L427-480 and prep.ts tables. Learned toggles present on every learn section listed.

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
Used by: is-sinavi/index.vue L22 (POOLS, VOCAB, build, labelOf).
Key parts: VocabItem L27, VOCAB L34 (from chukyu1/data.json vocab), rpKeys L43, POOLS L47, build L136, labelOf L339.
Data: imports chukyu1/data.json vocab (RAW_VOCAB) at L4.
Notes: EMOJI 💡 inside explain HTML at L147, L184, L307 (in strings, shown in UI). Replace with an icon. Imports from chukyu1/lib (cross page).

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
Purpose: 13-week activity grid with day detail and extras counters on home.
Used by: HomeDashboard.vue.
Key parts: props `days, tr, picked` (L16); emits `count`, `pick` (L22); `levelFor` (L30); `bump` (L85); `.step-btn:hover` (L252).
Data: receives summary `days` map; no storage.
Notes: DayBadgeIcon import. Own font sizes (`text-xs`, `text-sm`). Hover is primary border only.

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
Purpose: floating "back to top" button, shown after scroll.
Used by: SiteLayout.vue.
Key parts: props `label` (L12); `onScroll` (L15); `up` (L30); box-shadow uses ink tint (L55, not a fill).
Data: none.
Notes: Mounted only in SiteLayout; user reports it not visible on learning pages (check placement in layout, not here).

### src/components/BackupSheet.vue
Purpose: export/import backup file and cloud sync code sheet.
Used by: SiteLayout.vue.
Key parts: emit `exported` (L16); `exportFile` (L28); `copy` (L43); `onFile` (L53); `check` (L62); `apply(merge|replace)` (L66); `run` (L85); `link` (L97).
Data: localStorage progress keys via backup lib; sync code.
Notes: own font size `text-[..px]` (1 hit).

### src/components/BrandLogo.vue
Purpose: SVG wordmark logo; optional waving letters.
Used by: SiteFooter.vue, SiteLayout.vue.
Key parts: props `wave` (L19); font-size calc (L57); color ink (L60).
Data: none.
Notes: uses BrandMark.

### src/components/BrandMark.vue
Purpose: mark (glyph) of the brand at a given size.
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
Key parts: types `Pill, Q, Block` (L16-18); keyword data `★` titles (L40, L53, L66, L79, L92); `build` (L217); `start` (L232); keigo rows (L33, L183-187).
Data: inline cram data (no separate file).
Notes: EMOJI: `🔥` (L255), `⚠` (L267), `★` in titles (L40-92). PERSONAL: "Senin zayıfların" (your weaknesses) at L40, L53, L66. KEIGO: L33, L183-187 (move to business-nihongo). NO-LEARNED: learning section with no learned toggle. Own font sizes (2 hits).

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
Purpose: big animated number with glow.
Used by: HomeDashboard.vue.
Key parts: props (L22); `--real-ink` (L47); font-size 0.6em (L67).
Data: none.
Notes: none.

### src/components/guide/GuideBlocks.vue
Purpose: renders guide content blocks (text, example, box).
Used by: guide/GuidePage.vue.
Key parts: props `blocks: Block[]` (L6).
Data: block types from guide/types.ts.
Notes: uses ExampleSentence. Own font sizes (2 hits).

### src/components/guide/GuidePage.vue
Purpose: full grammar guide page: sections, jump links, learned stamp, quiz per section.
Used by: n4/index.vue, n5/index.vue.
Key parts: props `data: GuideData` (L15); `build` (L42); `open` (L46); jump-link `hover:bg-muted` (L64, light).
Data: GuideData from guide/types.ts.
Notes: uses LearnedStamp, MasteryQuiz, PagerNav. Own font sizes (2 hits).

### src/components/guide/types.ts
Purpose: types for guide blocks and page data.
Used by: GuideBlocks.vue, GuidePage.vue.
Key parts: `Block` (L2), `GuideData` (L13).
Data: type-only.
Notes: none.

### src/components/HomeDashboard.vue
Purpose: home screen: today card, sheets, numbers, weak-items panel, resume tiles.
Used by: index.vue (home).
Key parts: emit `summary` (L26); `refresh` (L67); `chips` (L90); `weakCols` (L115); `askResume` (L131); `askWeak` (L141); `tint` (L146); hover blocks `.resume-tile:hover` (L417-419), `button.weak-chip:hover/active` (L467-478, translate + border, no dark fill).
Data: reads progress summary via lib/dashboard.ts.
Notes: PERSONAL-leaning labels: "Tekrar etmen gerekenler" / "En çok yanlış yaptıkların" (L39-40); decide if this stays generic. Own font sizes (2 hits).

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

### src/components/LiquidCell.vue
Purpose: liquid tile: water rises on pointer hover and press; colour stays.
Used by: HomeDashboard.vue, pages/index.vue.
Key parts: props (L36); `layout` (L112); `makeDrops` (L147); `step` (L231); `splash` (L333); `onEnter` (L385); `onLeave` (L390); `onDown` (L401); `onUp` (L410).
Data: none.
Notes: follows the CLAUDE rule (no dark on hover). Touch has no hover (L396 comment).

### src/components/ListeningLesson.vue
Purpose: listening (chōkai) lesson: intro, pictures, options, text, quiz per item.
Used by: pages/kanji-n3-book/index.vue.
Key parts: props `part` (L24); `page` (L26); `picks` (L27); `solved` (L42); `score` (L43); `line` (L46).
Data: state in memory only.
Notes: own font sizes `text-[17px]` (L55, L62, L187) and `text-[15px]`; many text-sm hits (9 px hits total). Uses LearnedStamp and PagerNav, RevealText.

### src/components/MasteryQuiz.vue
Purpose: the one quiz engine (mastery algorithm, streaks, history, results).
Used by: textbook/TextbookLesson.vue, guide/GuidePage.vue, ExamCram.vue, chukyu1/index.vue, matsuya, n3-kelime, kanji-book-2, radikaller, n3-final, is-sinavi, n4/13-15 pages, and lib/test-route.ts (via word match), chukyu1/content.ts.
Key parts: export `Question` (L16); props `pool, build, storageKey, label` (L36); emit `finish` (L43); `start` (L96); `persist` (L105); `resume` (L125); `finish` (L149); `restart` (L169); `heat`/`fire` (L80-82).
Data: storage via `storageKey`; attempts list; engine in `@/engine/mastery`.
Notes: EMOJI: `🔥` (L325), `✓`/`✕` as decorative stamp (L431). Dark toast `bg-ink` (L302, not hover). Own font sizes `text-[15px]` (L493). Uses LeaveTestSheet, MissList, QuizHistory, QuizResults.

### src/components/MentorNote.vue
Purpose: home "mentor" note: greeting and next-step suggestion.
Used by: pages/index.vue.
Key parts: props `sum, tr` (L22); `run` (L33); `hold` (L38); `close` (L62); `greeting` (L68); `notes` (L77).
Data: from home summary.
Notes: text is generic (no personal analysis). Own font sizes (1 hit).

### src/components/MissList.vue
Purpose: nested list of missed questions with bar widths.
Used by: MasteryQuiz.vue, QuizHistory.vue, chukyu/TypedQuiz.vue.
Key parts: props `groups, depth` (L10); `width` (L11).
Data: none.
Notes: own font sizes (text-xl / text-lg, L21).

### src/components/PagerNav.vue
Purpose: prev/next pager with counter.
Used by: textbook/TextbookLesson.vue, guide/GuidePage.vue, ReadingLesson.vue, ListeningLesson.vue, matsuya, kanji-book-2, radikaller, n4/13-15.
Key parts: props `count, label` (L12); `go` (L16); `onKey` (L19).
Data: none.
Notes: own font size `text-sm` counter (L32).

### src/components/QuizHistory.vue
Purpose: quiz history panel: last score, averages, trend, worst items, all runs.
Used by: MasteryQuiz.vue, pages kanji-book-2, radikaller, n3-final.
Key parts: props `storageKey` (L14); `runs` (L31); `worst` (L33); `avg` (L36); `reset` (L52).
Data: storage via `storageKey` (loadHistory).
Notes: own font sizes `text-[11px]` (L81), `text-[15px]` (L60).

### src/components/QuizResults.vue
Purpose: results view after a test: score, delta vs previous, bars, diff sections.
Used by: MasteryQuiz.vue, chukyu/TypedQuiz.vue.
Key parts: props `history, current` (L15); `grade` (L45); `shown` (L53); `confetti` (L77); `sections` (L70).
Data: Attempt type from engine.
Notes: EMOJI-type glyph `✓` as chip mark (L74). Own font sizes (1 hit).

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
Purpose: footer: about, links, author credit, back-to-top.
Used by: SiteLayout.vue.
Key parts: `toTop` (L55); `.sf-kit:hover` translate (L176); hover rules (L292-311).
Data: none.
Notes: OWN-TYPE: `text-[13px]` / `text-[11px]` (L66, L86, L104, L107, L119, L140) and font-size in style (L169, L202, L276). Author name and email in footer (L119, L141): confirm intended. Hover rule (L296) uses primary tint, not dark.

### src/components/SiteLayout.vue
Purpose: app shell: header, menu (language, theme, furigana, answers, backup), floating tabs, back logic.
Used by: index.vue, chukyu1, business-nihongo, matsuya, blue-book, kanji-n3-book, n3-kelime, kanji-book-2, radikaller, n3-acil, n3-final, is-sinavi, n4/index, n4/13-15, n5/index.
Key parts: props (L27); `goUp` (L41); `back` (L59); `onDocPointer` (L75); `setTheme` (L108); `nextLang` (L135); `openBackup` (L149); reminder and sync tip (L154-185).
Data: settings in storage (theme, lang, furigana, hideAnswers).
Notes: OWN-TYPE `text-[11px]` (L259, L274, L294, L312, L321). No hover rule in this file. Uses BackButton, BackToTop, BackupSheet, BrandLogo, FloatingTabs (via StudyHeader), SiteFooter.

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
Purpose: daily study log (sessions, extras counts: monoxer, reading, listening, watching; monoxer weight 3).
Used by: 9 files (home dashboard, activity streak).
Key parts: `STUDY_LOG` key L12, `Session` L14, `EXTRAS` L28, `EXTRA_MAX`=20 L30, `readLog()` L49, `logSession()` L67, `extrasOf()` L85, `setCount()` L96, `setMonoxer()` L108, `MONOXER_WEIGHT`=3 L114, `diaryCount()` L116.
Data: localStorage `nihongo-studylog` (DayLog per date key).
Notes: no test file.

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
Purpose: user preferences refs (language, furigana on/off, hide answers) and load.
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
Used by: 4 files (HomeDashboard, ActivityStreak, home page).
Key parts: `POINTS` L24, `dayPoints()` L48, `pointsLevel()` L52, `PERFECT_POINTS`=15 L64, `badgeOf()` L71, `placeOf()` L86, `TEST_TOTALS` L119, `groupProgress()` L144, `weakItems()` L179, `streakOf()` L218, `summarize()` L280, `EXAM_SHORT` L446, `examShort()` L456.
Data: reads quiz-store and study-log keys.
Notes: tests: dashboard.test.ts. Contains "Today"/points copy; check for PERSONAL-style wording if it is shown to users.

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

### src/assets/main.css (1824 lines)

Imports and frame: fonts L3–5 (Plus Jakarta Sans variable, Klee One 400/600); `@import 'tailwindcss'` L7; `@theme` breakpoints forced to 9999px L12–17 (phone frame always); `rei-kit/web.css` L19, `rei-kit/motion.css` L21, `rei-kit/shell/mobile.css` L23.

Sections (comment headers, line numbers):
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
- L1341 Liquid cells (LiquidCell.vue)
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
- L1398, L1423 `.lc-host:hover` (liquid tile): OK by design.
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

