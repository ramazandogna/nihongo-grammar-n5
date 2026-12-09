import type { Question } from '@/engine/mastery'
import { plain, rubyWord } from '@/lib/ruby'
import { shuffleWith } from '@/engine/mastery'
import raw from './data.json'
import { convertData, orderPieces, type TypedItem } from './lib'

/**
 * The term-exam data, read once (furigana in the site notation) and turned
 * into test items: every vocab word, keigo form, pattern and question-bank
 * question becomes one item with a stable id, which the progress record
 * (per_item) and the quiz history use.
 *
 * Nothing here adds content: questions are built only from what data.json has.
 */

/* ── Data shapes (only what the page reads) ── */
export interface ScopeSet {
  set: string
  textbook?: string
  lesson?: string
  topic_tr?: string
  content_ref?: string | null
  data_status: string
}
export interface Exam {
  id: string
  title_jp: string
  title_tr: string
  skill: string
  format_tr: string
  scope?: ScopeSet[]
  scope_refs?: string[]
  content_ref?: string
  data_status?: string
  pass_criteria_jp?: string[]
  strategy_tr?: string[]
  app_action_tr?: string
}
export interface Day {
  date: string
  weekday_tr: string
  weekday_jp: string
  day_theme_tr?: string
  note_tr?: string
  exams: Exam[]
}
export interface Vocab {
  id: string
  word: string
  ruby: string
  reading: string
  meaning_tr: string
  example?: string
  source?: string
}
export interface KeigoVerb {
  plain: string
  sonkei: string[]
  kenjo: string[]
  examples: string[]
}
export interface PlainPolite {
  plain: string
  polite: string
  example?: string
}
export interface KeigoRule {
  id: string
  type: string
  pattern: string
  examples: string[]
  tip_tr?: string
}
export interface Pattern {
  id: string
  jp: string
  tr: string
  use_tr?: string
}
export interface DialogueLine {
  s: string
  jp: string
  blank?: string
  inferred?: boolean
}
export interface Dialogue {
  title_jp: string
  roleplay_set?: string
  roles: Record<string, string>
  lines: DialogueLine[]
  data_status?: string
  note_tr?: string
}
export interface BankQ {
  id: string
  exam_ids: string[]
  topic: string
  type: 'fill_choice' | 'multiple_choice' | 'reading_input' | 'text_input' | 'order'
  prompt: string
  choices?: string[]
  answer?: string
  answer_index?: number
  accepted?: string[]
  self_grade?: boolean
  explanation_tr?: string
}
export interface PlanDay {
  date: string
  focus: string[]
  minutes: number
}
export interface Data {
  meta: {
    title: string
    school: string
    class: string
    teacher: string
    exam_week: { start: string; end: string }
    important_notes: string[]
    data_status_legend: Record<string, string>
  }
  calendar: Day[]
  vocab: Vocab[]
  keigo_verbs: KeigoVerb[]
  teineigo: PlainPolite[]
  polite_words: PlainPolite[]
  keigo_rules: KeigoRule[]
  business_patterns: Pattern[]
  worksheets: Record<string, import('@/components/chukyu/Worksheet.vue').Sheet>
  dialogues: Record<string, Dialogue>
  roleplays: Record<string, Record<string, unknown> & { set: string; data_status?: string }>
  sakubun: Record<string, unknown>
  speech: Record<string, unknown>
  question_bank: BankQ[]
  study_plan: PlanDay[]
}

export const DATA = convertData(raw) as unknown as Data

/** Every exam with its day. */
export const EXAMS: (Exam & { date: string; weekday_tr: string })[] = DATA.calendar.flatMap((d) =>
  d.exams.map((e) => ({ ...e, date: d.date, weekday_tr: d.weekday_tr })),
)
export const examById = (id: string | null) => EXAMS.find((e) => e.id === id) ?? null

/* ── Labels ── */
export const SKILL_TR: Record<string, string> = {
  speaking: 'Konuşma',
  writing: 'Yazma',
  writing_vocab_keigo: 'Yazma · kelime · keigo',
  grammar_vocab: 'Dilbilgisi · kelime',
  reading_listening: 'Okuma · dinleme',
  grammar: 'Dilbilgisi',
}
export const TOPIC_TR: Record<string, string> = {
  vocab: 'Kelime · boşluk doldurma',
  kanji_reading: 'Kanji okuma',
  concept: 'Kavram',
  keigo_vocab: 'Keigo kelimesi',
  keigo_transform: 'Keigo\'ya çevir',
  keigo_verbs: 'Keigo fiilleri',
  teineigo: '丁寧語',
  polite_words: 'Kibar sözcükler',
  keigo_rules: 'Keigo kuralı',
  roleplay_phrase: 'Rol yapma kalıbı',
  dialogue_recall: 'Konuşmayı hatırla',
  sakubun_structure: 'Kompozisyon yapısı',
  speech_recall: 'Konuşma metni',
}
export const SHEET_TITLE: Record<string, string> = {
  worksheet_A: 'Çalışma kâğıdı A',
  worksheet_B: 'Çalışma kâğıdı B',
  worksheet_B_def: 'B · Kavram',
  worksheet_C: 'Çalışma kâğıdı C',
  worksheet_D: 'Çalışma kâğıdı D',
  keigo_practice_1ka: '敬語練習 1課',
  keigo_practice_2ka: '練習 2課',
}

/* ── Items ── */
export interface ChoiceItem {
  id: string
  kind: 'choice'
  /** How it is named in the mistakes list. */
  label: string
  build: () => Question
}
export interface TypedEntry {
  id: string
  kind: 'typed'
  label: string
  typed: TypedItem
}
export type Item = ChoiceItem | TypedEntry

const rng = Math.random
const pick = <T>(a: readonly T[]): T => a[Math.floor(rng() * a.length)]!
const hasKanji = (s: string) => /[一-鿿々]/.test(s)
/** The right option and up to three others, distinct by plain text and none of `exclude`. */
function options(right: string, pool: readonly string[], exclude: readonly string[] = []) {
  const seen = new Set([plain(right), ...exclude.map(plain)])
  const others: string[] = []
  for (const o of shuffleWith(pool, rng)) {
    const k = plain(o)
    if (seen.has(k)) continue
    seen.add(k)
    others.push(o)
    if (others.length === 3) break
  }
  const all = [right, ...others]
  return { options: all, answer: 0 }
}
/** Keep options' glosses aligned when options come from a lookup. */
function withGloss(q: Question, gloss: (o: string) => string | undefined): Question {
  return { ...q, glosses: q.options.map((o) => gloss(o) ?? '') }
}

const vocabItems: ChoiceItem[] = DATA.vocab.map((v) => ({
  id: `v:${v.id}`,
  kind: 'choice',
  label: rubyWord(v.word, v.reading),
  build: () => {
    const dirs = hasKanji(v.word) ? (['read', 'mean', 'word'] as const) : (['mean', 'word'] as const)
    const dir = pick(dirs)
    const others = DATA.vocab.filter((x) => x.id !== v.id)
    const explain = [`<b>${rubyWord(v.word, v.reading)}</b> — ${v.meaning_tr}`, v.example ? `<p class="jp mt-1">${v.example}</p>` : '']
      .filter(Boolean)
      .join('')
    const gloss = (key: 'reading' | 'meaning_tr' | 'word') => (o: string) => {
      const w = DATA.vocab.find((x) => x[key] === o)
      return w ? (key === 'meaning_tr' ? rubyWord(w.word, w.reading) : `${key === 'word' ? w.reading : w.word} · ${w.meaning_tr}`) : undefined
    }
    const size = v.word.length <= 5 ? ('big' as const) : ('jp' as const)
    if (dir === 'read')
      return withGloss(
        { kind: 'Kanji → okunuş', prompt: v.word, size, ...options(v.reading, others.map((x) => x.reading)), explain },
        gloss('reading'),
      )
    if (dir === 'mean')
      return withGloss(
        { kind: 'Kanji → anlam', prompt: v.word, size, ...options(v.meaning_tr, others.map((x) => x.meaning_tr)), explain },
        gloss('meaning_tr'),
      )
    return withGloss(
      { kind: 'Anlam → kelime', prompt: v.meaning_tr, size: 'text', ...options(v.word, others.map((x) => x.word)), explain },
      gloss('word'),
    )
  },
}))

/** A keigo form usable as an option ("(知らない＝存じません)" is a note, not a form). */
const isForm = (s: string) => !/^[（(]/.test(s)
const allForms = [
  ...DATA.keigo_verbs.flatMap((v) => [...v.sonkei, ...v.kenjo]),
  ...DATA.teineigo.map((t) => t.polite),
].filter(isForm)

const keigoVerbItems: ChoiceItem[] = DATA.keigo_verbs.flatMap((v, i) =>
  (
    [
      ['s', '尊敬語', 'karşı tarafın eylemi', v.sonkei],
      ['k', '謙譲語', 'kendi eylemin', v.kenjo],
    ] as const
  )
    .filter(([, , , forms]) => forms.filter(isForm).length)
    .map(([k, name, tr, forms]) => ({
      id: `kv:${i}:${k}`,
      kind: 'choice' as const,
      label: `「${v.plain}」の${name}`,
      build: (): Question => ({
        kind: `${name} · ${tr}`,
        prompt: `「${v.plain}」の${name}は？`,
        size: 'jp',
        ...options(pick(forms.filter(isForm)), allForms, forms),
        explain: [
          v.sonkei.length ? `<b>尊敬語</b>: ${v.sonkei.join('、')}` : '',
          v.kenjo.length ? `<b>謙譲語</b>: ${v.kenjo.join('、')}` : '',
          ...v.examples.map((e) => `<span class="jp">${e}</span>`),
        ]
          .filter(Boolean)
          .join('<br>'),
      }),
    })),
)

const politeItems = (list: PlainPolite[], prefix: string, name: string): ChoiceItem[] =>
  list.map((t, i) => ({
    id: `${prefix}:${i}`,
    kind: 'choice',
    label: `「${t.plain}」→ ${t.polite}`,
    build: () => ({
      kind: name,
      prompt: `「${t.plain}」を丁寧に言うと？`,
      size: 'jp',
      ...options(t.polite, list.map((x) => x.polite)),
      explain: t.example ? `<span class="jp">${t.example}</span>` : undefined,
    }),
  }))

const ruleItems: ChoiceItem[] = DATA.keigo_rules.flatMap((r, ri) =>
  r.examples.map((ex, ei) => ({
    id: `kr:${r.id}:${ei}`,
    kind: 'choice' as const,
    label: ex,
    build: (): Question => {
      const q: Question = {
        kind: 'Hangi kalıp?',
        prompt: ex,
        size: 'jp',
        ...options(
          r.pattern,
          DATA.keigo_rules.filter((_, j) => j !== ri).map((x) => x.pattern),
        ),
        explain: `<b>${r.type}</b><br>${r.pattern}${r.tip_tr ? `<br>${r.tip_tr}` : ''}`,
      }
      return withGloss(q, (o) => DATA.keigo_rules.find((x) => x.pattern === o)?.type)
    },
  })),
)

const patternItems: ChoiceItem[] = DATA.business_patterns.map((p) => ({
  id: `bp:${p.id}`,
  kind: 'choice',
  label: p.jp,
  build: () => {
    const others = DATA.business_patterns.filter((x) => x.id !== p.id)
    const explain = `<span class="jp">${p.jp}</span><br>${p.tr}${p.use_tr ? ` · <i>${p.use_tr}</i>` : ''}`
    return rng() < 0.5
      ? withGloss(
          { kind: 'Kalıp → anlam', prompt: p.jp, size: 'jp', ...options(p.tr, others.map((x) => x.tr)), explain },
          (o) => DATA.business_patterns.find((x) => x.tr === o)?.use_tr,
        )
      : withGloss(
          { kind: 'Anlam → kalıp', prompt: p.tr, size: 'text', ...options(p.jp, others.map((x) => x.jp)), explain },
          (o) => DATA.business_patterns.find((x) => x.jp === o)?.tr,
        )
  },
}))

/** A question-bank question: choice ones for MasteryQuiz, the rest for TypedQuiz. */
function bankItem(q: BankQ): Item {
  const id = `q:${q.id}`
  const label = plain(q.prompt).slice(0, 60)
  const kind = TOPIC_TR[q.topic] ?? q.topic
  if (q.type === 'fill_choice' || q.type === 'multiple_choice') {
    const choices = q.choices ?? []
    const answer =
      q.type === 'multiple_choice' ? (q.answer_index ?? 0) : Math.max(0, choices.findIndex((c) => plain(c) === plain(q.answer ?? '')))
    return {
      id,
      kind: 'choice',
      label,
      build: () => ({ kind, prompt: q.prompt, size: 'jp', options: [...choices], answer, explain: q.explanation_tr }),
    }
  }
  if (q.type === 'order') {
    const pieces = orderPieces(q.prompt)
    const head = q.prompt.slice(0, Math.max(q.prompt.lastIndexOf('：'), 0)).trim()
    return {
      id,
      kind: 'typed',
      label,
      typed: {
        id,
        mode: 'order',
        kind,
        prompt: head && head !== 'Sırala' ? head : 'Parçaları doğru sıraya koy.',
        answer: q.answer ?? '',
        pieces,
        note: q.explanation_tr,
      },
    }
  }
  return {
    id,
    kind: 'typed',
    label,
    typed: {
      id,
      mode: q.self_grade ? 'self' : 'type',
      kind: q.type === 'reading_input' ? 'Okunuşunu hiragana ile yaz' : kind,
      prompt: q.prompt,
      answer: q.answer ?? '',
      accepted: q.accepted,
      note: q.explanation_tr,
    },
  }
}
const bankItems = DATA.question_bank.map(bankItem)

export const ITEMS = new Map<string, Item>(
  [...vocabItems, ...keigoVerbItems, ...politeItems(DATA.teineigo, 'tg', '丁寧語'), ...politeItems(DATA.polite_words, 'pw', 'Kibar sözcük'), ...ruleItems, ...patternItems, ...bankItems].map(
    (x) => [x.id, x],
  ),
)
const KEIGO_IDS = [...ITEMS.keys()].filter((id) => /^(kv|tg|pw|kr):/.test(id))

/* ── Sets per exam ── */
export interface QuizSet {
  id: string
  title: string
  sub: string
  engine: 'choice' | 'typed'
  ids: string[]
}
const bankOf = (examId: string, kind: Item['kind']) =>
  bankItems.filter((x) => x.kind === kind && DATA.question_bank.find((q) => `q:${q.id}` === x.id)!.exam_ids.includes(examId)).map((x) => x.id)

/** The tests of an exam, from its scope: kelime, keigo, kalıplar and its own question-bank questions. */
export function examSets(examId: string): QuizSet[] {
  const e = examById(examId)
  if (!e) return []
  const refs = e.scope_refs ?? []
  const sets: QuizSet[] = []
  if (refs.includes('vocab'))
    sets.push({ id: 'vocab', title: 'Kelime kartları', sub: 'Kanji → okunuş · kanji → anlam · anlam → kelime', engine: 'choice', ids: vocabItems.map((x) => x.id) })
  if (refs.includes('keigo_verbs'))
    sets.push({ id: 'keigo', title: 'Keigo kalıpları', sub: '尊敬語 · 謙譲語 · 丁寧語 · kibar sözcükler · kurallar', engine: 'choice', ids: KEIGO_IDS })
  if (examId === 'biz_roleplay')
    sets.push({ id: 'patterns', title: 'İş konuşması kalıpları', sub: 'Kalıp ↔ anlam', engine: 'choice', ids: patternItems.map((x) => x.id) })
  const bc = bankOf(examId, 'choice')
  if (bc.length) sets.push({ id: 'bank-c', title: 'Soru bankası · seçmeli', sub: 'Boşluk doldurma ve çoktan seçmeli', engine: 'choice', ids: bc })
  const bt = bankOf(examId, 'typed')
  if (bt.length) sets.push({ id: 'bank-t', title: 'Soru bankası · yazmalı', sub: 'Okunuş yazma, keigo\'ya çevirme, sıralama', engine: 'typed', ids: bt })
  return sets
}

/** Worksheet line ids, `ws:<sheet>:<n>` (n = 0 for the definition question). */
export const sheetIds = (sheetId: string) => {
  const s = DATA.worksheets[sheetId]
  return s?.items?.length ? s.items.map((it) => `ws:${sheetId}:${it.n}`) : s?.choices ? [`ws:${sheetId}:0`] : []
}
/** The exam has the teacher's worksheets in its scope. */
export const hasSheets = (examId: string) => !!examById(examId)?.scope_refs?.includes('worksheets')

/** Everything an exam's readiness is counted over: its test items and, if any, its worksheet lines. */
export function readinessIds(examId: string): string[] {
  const ids = new Set(examSets(examId).flatMap((s) => s.ids))
  if (hasSheets(examId)) for (const k of Object.keys(DATA.worksheets)) for (const id of sheetIds(k)) ids.add(id)
  return [...ids]
}
