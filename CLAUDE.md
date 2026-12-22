# reinihongo: rules for every agent

Mobile-first Japanese study app (Vue 3 + vite-ssg + rei-kit + Tailwind 4). Real people use it daily on phones.

## 1. Map first, never read the whole codebase

`docs/PROJECT_MAP.md` is the index of the app: every route, component, lib module and data file, what it does, and where its key parts are.

Every agent and sub-agent works in this order:

1. Read `docs/PROJECT_MAP.md`.
2. Find the entries the task touches. Open only those files, and only the lines you need.
3. Make the change.
4. Update the touched entries in `docs/PROJECT_MAP.md` (new file, renamed export, moved section, changed purpose). Keep entries short.
5. Stop.

Do not scan `src/` from scratch, and do not ask a sub-agent to "explore the codebase". Give it the map entries instead. If the map is wrong or missing something, fix that entry; to re-map a whole area, use the `project-mapper` agent on that folder only.

## 2. App rules

- **No emoji anywhere in the UI or content.** Use an icon (or a kanji glyph in a plate, as the home sheets do). Typographic marks used as text (✓ ✗ → ・) are allowed only inside running Japanese/Turkish prose, never as decorations or bullets.
- **One test engine.** Every quiz runs on `src/components/MasteryQuiz.vue` (mastery algorithm described in `ARCHITECTURE.md`). Do not write a second quiz loop. Exams that need a timer use `JlptExam.vue`, which records into the same history.
- **Every learning section has a "learned" toggle.** Use `LearnedStamp.vue` / `StampToggle.vue`, and log it with `logLearnedOnce(learnedKey(path, id))` from `src/lib/learned.ts` so the home page counts it.
- **One reading scale for all study pages (N5, N4, N3 and the rest).** Body text 17–18px on phones, Japanese example lines larger than the Turkish next to them, headings in the same steps everywhere. No page gets its own font sizes. Shared classes live in `src/assets/main.css`.
- **General audience.** Nothing personal (no "my weaknesses", no one person's exam analysis). Write to any learner.
- **Keigo and business language belong in `/business-nihongo/`.**
- **No dead code.** Remove what a change makes unused (imports, CSS, data, i18n strings).
- **Hover and press never turn a surface black or ink-coloured.** A liquid tile (`.lc-host` + `LiquidCell`) keeps its colour; only its water rises.
- **Icons only through `AppIcon.vue`.** No file imports `lucide-vue-next` except `AppIcon.vue`. A new icon: add it to `ICONS` there, then `<AppIcon name="...">` (dynamic: `:name="ok ? 'check' : 'x'"`). A standalone icon sits on `.icon-plate` (tone wash, control radius), never bare.
- **One interaction language** (main.css "One interaction language"): anything tappable is `.tap` (plain plates add `.tap-tint`), its icon plate `.tap-ico`. Hover on a desktop and press on a phone show the same thing. Never write a page-only hover.
- **One look for the whole app.** Colours come from the rei-kit palette and material the reader picks in the menu (`ThemePicker.vue`). A page never sets its own palette, and nothing hard-codes a hex colour for UI: use the palette roles (`--color-primary`, `--color-positive`…).
- **Colours:** the palette's primary for all tiles; the streak alone keeps its flame. No loud, saturated extras.
- **Accessibility:** 44px touch targets, visible focus, `prefers-reduced-motion` respected, no information by colour alone.
- **Motion is shared.** Sections fall in by themselves (`lib/drop-in.ts`, wired in SiteLayout); numbers count up with `GlowNumber`. Do not add per-page entrance animations or shimmering text.
- **Progress is never lost.** Store progress only in `localStorage` keys named `nihongo-<area>:<thing>` holding JSON (lists, counts, flags, objects); the backup and the cloud sync carry and join them by themselves (`lib/backup.ts` `mergeProgress`). A device-only setting goes in `SETTINGS` there. After writing progress, call `requestSync()` (quiz-store, study-log and LearnedStamp already do).

## 3. Working rules

- Replies to the owner in Turkish.
- Commit and push to `main` after each finished stage, with a clear conventional message.
- Never add `Co-Authored-By: Claude` or any Claude/Claude Code attribution to commits, PRs or code.
- Do not write new tests unless asked. Keep the existing ones passing: `pnpm -s type-check`, `pnpm -s test`, `pnpm -s build-only`.
- Copyrighted material (past exam papers, scanned books, their audio) never goes into the repository.

## 4. Adding a section (a new study page)

A new section follows the same steps every time; when they are followed, everything above comes for free.

1. **Register it** in `src/site.ts` `PAGES`: `path`, `icon` (one kanji), `title`, `description`, `langs`, `group` (`grammar`, `kanji`, `phrases`), `en`. The home sheet, the menu, the head tags and the prerender list read it from there. Add its place in `ORDER` and a two-word `TAG` in `src/pages/index.vue`, and its URL to `public/sitemap.xml` (written by hand; `sitemap.test.ts` checks it).
2. **Make the folder** `src/pages/<path>/index.vue`: call `usePage('<path>')`, wrap everything in `<SiteLayout>`. Nothing else in the shell is the page's job (header, back, menu, back-to-top, footer, theme, entrance motion).
3. **Pick the template, do not build one:**
   - lessons with read / grammar / words / practice / test → `textbook/CoursePage.vue` + `data.ts` typed by `textbook/types.ts` (as `/business-nihongo/`);
   - a long grammar guide with jump links → `guide/GuidePage.vue` + `data.json` typed by `guide/types.ts` (as `/n5/`);
   - anything else: `StudyHeader` for the title, `StudyTabs` (floating tabs) for the stages, `PagerNav` for one topic at a time.
4. **Learning parts** each get `LearnedStamp` (key `learnedKey(path, id)`); **tests** run on `MasteryQuiz` (timed exams: `JlptExam`). Both already write history, points, the home counters and the sync.
5. **Text and type:** body on the shared reading scale (`.study-type` is set by SiteLayout); icons through `AppIcon`; no emoji; written for any learner; keigo goes to `/business-nihongo/`.
6. **Map it:** add the page and its data file to `docs/PROJECT_MAP.md`, then run `pnpm -s type-check`, `pnpm -s test`, `pnpm -s build-only`.

## 5. Agents in this repo

- `project-mapper` (Haiku): builds and refreshes `docs/PROJECT_MAP.md`, one folder at a time.
- `design-critic` (Sonnet): read-only aesthetic and layout review; reports problems, changes nothing.
