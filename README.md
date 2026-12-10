# reinihongo

reinihongo is a Japanese learning app (Japonca öğrenme uygulaması): the books from my Japanese classes, the Japanese I use at work, and JLPT N5–N3 preparation.

**Live:** https://reinihongo.vercel.app/

Explanations are in Turkish, and the menu is in Turkish and English. Some pages are also in English and Chinese.

## Features

- **Furigana on every kanji.** One switch turns it on or off.
- **Hidden meanings.** Translations are blurred until you tap them, so you guess first.
- **One topic per page.** Long lists are split into pages.
- **JLPT-style tests.**
  - Three question types: 漢字読み (readings, with ゛ / long-vowel / っ traps), 表記 (the right kanji among look-alikes) and meaning.
  - A question keeps coming back until you get it right twice.
  - If you leave a test, it continues where you stopped.
  - Each test keeps a history: score trend and the items you missed most.
- **Works on phones.** No horizontal scrolling at 360px. Light and dark themes.

## Contents

The home menu has four blocks.

### 📖 Grammar

| Page | Content | Languages |
| --- | --- | --- |
| [N5 Grammar](https://reinihongo.vercel.app/n5/) | N5 grammar, kanji, quizzes | TR |
| [N4 Grammar](https://reinihongo.vercel.app/n4/) | All N4 grammar, kanji, vocabulary, quizzes; lessons 13・14・15 ([`/n4/13-15/`](https://reinihongo.vercel.app/n4/13-15/), linked from the N4 page) | TR (13–15: TR · EN · ZH) |
| [N3 Blue Book](https://reinihongo.vercel.app/blue-book/) | Reading, grammar, word game, exercises and tests, lesson by lesson | TR |

### 📰 Reading

| Page | Content | Languages |
| --- | --- | --- |
| [Past N3 Papers](https://reinihongo.vercel.app/past-n3/) | Past JLPT N3 exams, fully explained, with audio | TR |
| [N3 Reading · Listening](https://reinihongo.vercel.app/kanji-n3-book/) | Reading (問題4・5) and listening lessons from the N3 Kanji Book | TR |

### 🖌️ Kanji

| Page | Content | Languages |
| --- | --- | --- |
| [Kanji Book 2](https://reinihongo.vercel.app/kanji-book-2/) | 210 kanji in 18 units | TR |
| [Radicals](https://reinihongo.vercel.app/radikaller/) | 55 radicals, 378 N3 kanji and their words, lessons and tests (includes the N3 Kanji Book's kanji questions) | TR |

### 💬 Expressions

| Page | Content | Languages |
| --- | --- | --- |
| [Matsuya](https://reinihongo.vercel.app/matsuya/) | Menu, customer dialogues, order slips, online orders | TR |
| [Business Nihongo](https://reinihongo.vercel.app/business-nihongo/) | ISI ビジネス日本語 中級Ⅰ: notices, 敬語, business writing | TR |

> The past exam papers and their audio are copyrighted. They are kept out of the repository (`assets/past-n3/` is gitignored), so the public site shows that page without its content.

## Tech stack

- [Vue 3](https://vuejs.org) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [rei-kit](https://github.com/ramazandogna/rei-kit): the UI kit, created and licensed by Ramazan Doğan
- [vite-ssg](https://github.com/antfu-collective/vite-ssg): every page is prerendered to HTML
- Hosted on [Vercel](https://vercel.com) (`vercel.json`); the old GitHub Pages address forwards there

## Getting started

Requires Node ≥ 22.18 and pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # type-check + prerendered site in dist/
pnpm preview
```

To build for a sub-path, as GitHub Pages does: `VITE_BASE=/nihongo-grammar-n5/ pnpm build`.

## Hosting and the old address

- **Vercel** builds this repo with `pnpm build` and serves `dist/` at https://reinihongo.vercel.app/
  (`vercel.json`: trailing slashes, long cache for `/assets/`, `404.html` for unknown paths).
  `public/robots.txt` and `public/sitemap.xml` are for this site; a test keeps the sitemap in step with `src/site.ts`.
- **GitHub Pages** (https://ramazandogna.github.io/nihongo-grammar-n5/) is still deployed by
  `.github/workflows/deploy.yml`, with `VITE_REDIRECT=1`: noindex, canonical links to Vercel and a
  no-JavaScript refresh. An inline script in `index.html` sends every page to the same page on Vercel.
  GitHub Pages cannot send a real HTTP 301, so this is a client-side redirect.
- **Progress moves along.** localStorage is per site, so the redirect packs the `nihongo-*` keys
  (gzip + base64url) into the URL fragment, `#rn-transfer=…`; the new site merges them like a backup
  file (`src/lib/transfer.ts`). If that is not possible, the new site suggests cloud sync or a backup file,
  and `?rn-stay=1` opens the old site without redirecting.

## Project structure

```
src/
  site.ts                  page registry: path, title, palette, languages, menu folder
  pages/<path>/index.vue   one page per folder; the folder is the URL
                           (pages/n4/13-15 → /n4/13-15/)
  components/              SiteLayout, MasteryQuiz, QuizHistory, ReadingLesson,
                           ListeningLesson, textbook/* (course template)
  lib/                     jlpt.ts (question builder), kanji-similar.ts,
                           quiz-store.ts (resume + history), ruby.ts (furigana notation)
legacy/                    the original single-file HTML pages (data source for n5/n4)
scripts/extract-legacy.ts  legacy/ → data.json
```

### Adding a page

1. Create `src/pages/<folder>/index.vue`, calling `usePage('/<folder>/')` and wrapping its content in `<SiteLayout>`.
2. Add an entry to `PAGES` in `src/site.ts`: title, description, English menu text, palette, languages and menu folder.

The route, menu card, `<head>` and prerendering all come from these two files.

### Content notation

| Syntax | Meaning |
| --- | --- |
| `{漢字\|かんじ}` | kanji with furigana |
| `[[text]]` | highlighted part |
| `[word]` | the word being tested (underlined) |

## License

© 2026 Ramazan Doğan. All rights reserved. See [LICENSE](LICENSE).

This project is proprietary. Copying, sharing or distributing it without written permission is prohibited and is a copyright infringement.
For questions and permission requests: doganrmzn40 [ at ] gmail [ . ] com

Built with [rei-kit](https://github.com/ramazandogna/rei-kit), created and licensed by Ramazan Doğan.
