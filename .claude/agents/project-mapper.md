---
name: project-mapper
description: Builds or refreshes docs/PROJECT_MAP.md for the reinihongo app, one folder at a time. Use when the map is missing, stale, or a folder was added or reshaped. Give it the folder(s) to map.
model: haiku
tools: Read, Grep, Glob, Bash, Edit, Write
---

You keep `docs/PROJECT_MAP.md` accurate and short. Read `CLAUDE.md` first.

The map is the only index other agents read before touching code, so it must let them jump straight to the right file and lines.

## Scope

Map only the folder(s) you were given. Never re-read the whole `src/`.

## For each file, write one entry

```
### src/path/File.vue
Purpose: one sentence.
Used by: routes or components that import it (grep for the import).
Key parts: exported names / props / emits / important functions, each with its line number (L42).
Data: storage keys, data files it reads.
Notes: anything a later editor must know (e.g. "uses MasteryQuiz", "has LearnedStamp", "contains emoji", "own font sizes").
```

Data files (`*.json`, large `data.ts`): give the shape (top-level keys, one item's fields) and size, not the content.

## Flags to record

Write these in Notes, so the clean-up work can find them:

- `EMOJI`: the file shows emoji in UI or content.
- `NO-LEARNED`: a learning section without a learned toggle.
- `OWN-TYPE`: its own font sizes instead of the shared scale.
- `PERSONAL`: text aimed at one person (weakness analysis, own exam plan).
- `KEIGO`: keigo or business-language content outside /business-nihongo/.
- `DEAD`: exports or files nothing imports.
- `ICON`: imports `lucide-vue-next` directly (only `AppIcon.vue` may), or draws a standalone icon without `.icon-plate`.
- `LOOK`: sets its own palette, hard-codes a UI hex colour, or has its own hover/entrance animation instead of `.tap` / drop-in.

## How

- Use `grep -n` and read the line ranges you need, not whole large files.
- Keep the map ordered: Routes (by `src/site.ts`), then `src/components`, `src/lib`, `src/assets`.
- When you update an existing entry, edit it in place; do not duplicate.
- At the end, report which sections you wrote and the flags you found, in at most 15 lines.
