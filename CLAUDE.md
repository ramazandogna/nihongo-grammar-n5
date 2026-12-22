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

- **No emoji anywhere in the UI or content.** Use lucide-vue-next icons (or a kanji glyph in a plate, as the home sheets do). Typographic marks used as text (✓ ✗ → ・) are allowed only inside running Japanese/Turkish prose, never as decorations or bullets.
- **One test engine.** Every quiz runs on `src/components/MasteryQuiz.vue` (mastery algorithm described in `ARCHITECTURE.md`). Do not write a second quiz loop. Exams that need a timer use `JlptExam.vue`, which records into the same history.
- **Every learning section has a "learned" toggle.** Use `LearnedStamp.vue` / `StampToggle.vue`, and log it with `logLearnedOnce(learnedKey(path, id))` from `src/lib/learned.ts` so the home page counts it.
- **One reading scale for all study pages (N5, N4, N3 and the rest).** Body text 17–18px on phones, Japanese example lines larger than the Turkish next to them, headings in the same steps everywhere. No page gets its own font sizes. Shared classes live in `src/assets/main.css`.
- **General audience.** Nothing personal (no "my weaknesses", no one person's exam analysis). Write to any learner.
- **Keigo and business language belong in `/business-nihongo/`.**
- **No dead code.** Remove what a change makes unused (imports, CSS, data, i18n strings).
- **Hover and press never turn a surface black or ink-coloured.** A liquid tile (`.lc-host` + `LiquidCell`) keeps its colour; only its water rises.
- **Colours:** the page palette's primary for all tiles; the streak alone keeps its flame. No loud, saturated extras.
- **Accessibility:** 44px touch targets, visible focus, `prefers-reduced-motion` respected, no information by colour alone.

## 3. Working rules

- Replies to the owner in Turkish.
- Commit and push to `main` after each finished stage, with a clear conventional message.
- Never add `Co-Authored-By: Claude` or any Claude/Claude Code attribution to commits, PRs or code.
- Do not write new tests unless asked. Keep the existing ones passing: `pnpm -s type-check`, `pnpm -s test`, `pnpm -s build-only`.
- Copyrighted material (past exam papers, scanned books, their audio) never goes into the repository.

## 4. Agents in this repo

- `project-mapper` (Haiku): builds and refreshes `docs/PROJECT_MAP.md`, one folder at a time.
- `design-critic` (Sonnet): read-only aesthetic and layout review; reports problems, changes nothing.
