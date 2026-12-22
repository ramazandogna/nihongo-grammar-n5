<div align="center">

# reinihongo

**A calm, sign-up-free Japanese study app, from JLPT N5 to N3.**

Grammar, kanji, vocabulary, reading, listening and workplace Japanese in one place,
with a test engine that keeps asking until you really know the answer.

[**Open the app →**](https://reinihongo.vercel.app/)

</div>

<p align="center">
  <img src="docs/media/dracula-v-home.jpg" width="200" alt="Home: places to study and your progress" />
  <img src="docs/media/dracula-v-quiz2.jpg" width="200" alt="A test question after answering" />
  <img src="docs/media/tokyo-night-v-lesson.jpg" width="200" alt="Radicals lesson with the study plan" />
  <img src="docs/media/tokyo-night-v-activity.jpg" width="200" alt="Activity calendar and daily extras" />
</p>

## Why it exists

reinihongo started as a private notebook: the books from my Japanese classes, the words I need at work,
and my JLPT notes. As it grew it turned into a full resource, so it is now open for any learner to use.

- **No account.** Open it and start. Progress is saved on your device.
- **Nothing is lost.** Back up to a file, or sync between devices with one code. Two devices merge; nothing is overwritten.
- **Made for phones.** Every page works at 360 px, with large Japanese text and 44 px touch targets.

## What's inside

| Area | What you study |
| --- | --- |
| **Grammar** | Full N5 and N4 guides, N4 lessons 13–15, the N3 Blue Book lesson by lesson, an N3 final review with 92 grammar points, comparison sheets and strategies, last-minute N3 cards |
| **Vocabulary** | Core N3 word groups with reading and spelling tests |
| **Kanji** | Kanji Book 2 (210 kanji in 18 units); 55 radicals with 378 N3 kanji and 566 words |
| **Reading · Listening** | N3 reading (問題4・5) and listening (聴解 問題1・2) lessons |
| **Workplace Japanese** | Business Nihongo (notices, 敬語, business writing) and real restaurant vocabulary |

Explanations are written in Turkish. The interface is in Turkish and English, and the radicals course and
N4 lessons 13–15 are fully available in English.

## How it helps you learn

### One test engine

Every quiz in the app runs on the same mastery loop:

- An item is done only after you answer it **right twice**.
- A wrong answer resets the item and brings the **same question** back two places later, unchanged, until you master it.
- After two misses on a question, it is simplified to two options so you can rebuild from there.
- Options are shuffled on every showing.
- JLPT-style question types: 漢字読み (readings, with ゛ / long-vowel / っ traps), 表記 (the right kanji among look-alikes) and meaning.
- Leave a test and it picks up exactly where you stopped. Each test keeps a history of scores and your most-missed items.

Timed mock exams run on a separate exam screen that records into the same history.

### "I learned this" seals

Every learning section ends with a seal. Tick it when you have learned the section; the home page counts it.

### Daily and yearly tracking

- A **streak** of days in a row and a daily points total.
- A **study calendar** of the last 16 weeks: tests, learned sections and outside study (reading, listening, watching) each colour a day.
- Overall accuracy, finished tests and a "continue where you left off" card on the home page.

### Reading comfort

- Furigana on every kanji, with one switch.
- Translations stay blurred until you tap, so you guess first.
- One reading scale across every page. Ten colour palettes and three surfaces (plain, soft, glass) that apply to the whole app.

## Built with

- [Vue 3](https://vuejs.org) + TypeScript
- [rei-kit](https://github.com/ramazandogna/rei-kit): the UI kit behind every component, palette and surface, created by Ramazan Doğan
- [Tailwind CSS 4](https://tailwindcss.com)
- [vite-ssg](https://github.com/antfu-collective/vite-ssg): every page is prerendered to static HTML
- Hosted on [Vercel](https://vercel.com)

## Running it locally

Requires Node ≥ 22.18 and pnpm.

```sh
pnpm install
pnpm dev         # http://localhost:5173
pnpm build       # type-check + prerendered site in dist/
pnpm test        # unit tests
```

## Project structure

```
src/
  site.ts                  page registry: path, title, languages, menu group
  pages/<path>/index.vue   one folder per page; the folder is the URL
  components/              SiteLayout, MasteryQuiz, JlptExam, LearnedStamp,
                           guide/ and textbook/ page templates
  lib/                     backup and sync, study log, quiz store, furigana notation
docs/PROJECT_MAP.md        index of every route, component and data file
ARCHITECTURE.md            the mastery algorithm and other design decisions
```

New study pages follow a fixed recipe (register in `src/site.ts`, pick a template, add seals and tests);
see [CLAUDE.md](CLAUDE.md) §4.

### Content notation

| Syntax | Meaning |
| --- | --- |
| `{漢字\|かんじ}` | kanji with furigana |
| `[[text]]` | highlighted part |
| `[word]` | the word being tested (underlined) |

## License

© 2026 Ramazan Doğan. All rights reserved. See [LICENSE](LICENSE).

The app is free to use at [reinihongo.vercel.app](https://reinihongo.vercel.app/). The source code, texts
and data are proprietary: copying, sharing or redistributing them without written permission is not allowed.
For permission requests: doganrmzn40 [ at ] gmail [ . ] com
