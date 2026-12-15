import type { Question } from '@/engine/mastery'
import { boxSource, toNotation } from '@/pages/chukyu1/lib'
import type { TypedItem } from '@/pages/chukyu1/lib'
import { vocab as RAW_VOCAB } from '@/pages/chukyu1/data.json'
import { ITEMS as BP, SECTIONS as BP_SECTIONS } from './bunpo'
import { MODEL, SECTION_TR, SPEECH, TEMPLATE } from './sakubun'
import { BLANKS, CONVERT, DEFINITION, POLITE, RP, VERBS, kanaOf, kanjiOf } from './prep'

/**
 * Every test of the three apps as a pool of string keys and one `build`.
 * Keys: rpn:<set>:<i> (what do I say next), rph:<set>:<i> (how is this said),
 * bl:<id> (fill the blank), rd:/mn:<vocab id> (reading, meaning), def,
 * son:/ken:<verb i>, pol:<i>, cv:<id> (convert to keigo).
 */

const shuffle = <T>(a: readonly T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j]!, b[i]!]
  }
  return b
}
const pickOthers = <T>(all: readonly T[], not: (x: T) => boolean, n = 3) => shuffle(all.filter((x) => !not(x))).slice(0, n)
const unmark = (s: string) => s.replace(/\[\[|\]\]/g, '')

export interface VocabItem {
  id: string
  word: string
  ruby: string
  reading: string
  tr: string
}
export const VOCAB: VocabItem[] = RAW_VOCAB.map((v) => ({
  id: v.id,
  word: v.word,
  ruby: toNotation(v.ruby),
  reading: v.reading,
  tr: v.meaning_tr,
}))

/* ── Pools ── */
export const rpKeys = (set: string, kind: 'n' | 'h') => {
  const s = RP.find((x) => x.id === set)!
  return s.steps.map((st, i) => ({ st, i })).filter(({ st }) => kind === 'h' || st.cue).map(({ i }) => `rp${kind}:${set}:${i}`)
}
export const POOLS: Record<string, { title: string; sub: string; keys: () => string[]; typed?: () => TypedItem[] }> = {
  'rp-A-n': { title: 'A · Sonra ne derim?', sub: 'Öğretmenin cümlesi → senin cevabın', keys: () => rpKeys('A', 'n') },
  'rp-A-h': { title: 'A · Bu nasıl denir?', sub: 'Türkçe → Japonca cümle', keys: () => rpKeys('A', 'h') },
  'rp-B-n': { title: 'B · Sonra ne derim?', sub: 'Öğretmenin cümlesi → senin cevabın', keys: () => rpKeys('B', 'n') },
  'rp-B-h': { title: 'B · Bu nasıl denir?', sub: 'Türkçe → Japonca cümle', keys: () => rpKeys('B', 'h') },
  'rp-C-n': { title: 'C · Sonra ne derim?', sub: 'Öğretmenin cümlesi → senin cevabın', keys: () => rpKeys('C', 'n') },
  'rp-C-h': { title: 'C · Bu nasıl denir?', sub: 'Türkçe → Japonca cümle', keys: () => rpKeys('C', 'h') },
  'rp-all': {
    title: 'Karışık · A + B + C',
    sub: 'Üç konuşmanın tüm soruları',
    keys: () => ['A', 'B', 'C'].flatMap((s) => [...rpKeys(s, 'n'), ...rpKeys(s, 'h')]),
  },

  'ws-choice': { title: 'Boşluk doldur (seçmeli)', sub: 'Kâğıt A–D, 20 cümle + tanım sorusu', keys: () => [...BLANKS.map((b) => `bl:${b.id}`), 'def'] },
  'ws-typed': {
    title: 'Boşluk doldur (yazarak)',
    sub: 'Sınavdaki gibi: kutudaki kelimeyi yaz',
    keys: () => [],
    typed: () =>
      BLANKS.map((b) => ({
        id: `wt:${b.id}`,
        mode: 'type' as const,
        kind: `Kâğıt ${b.sheet} · kutu: ${b.box.join('・')}`,
        prompt: `${b.q}<br><span class="text-ink-soft text-sm">${b.tr}</span>`,
        answer: b.answer,
        accepted: b.accepted,
        note: `${b.show}${b.note ? ` — ${b.note}` : ''}`,
      })),
  },
  'vo-read': { title: 'Okunuş', sub: '40 kelime · kanji → okunuşu', keys: () => VOCAB.filter((v) => /[一-鿿]/.test(v.word)).map((v) => `rd:${v.id}`) },
  'vo-mean': { title: 'Anlam', sub: '40 kelime · Japonca → Türkçe', keys: () => VOCAB.map((v) => `mn:${v.id}`) },

  'sk-step': { title: 'Hangi adım?', sub: 'Kalıp → 6 adımdan hangisi', keys: () => TEMPLATE.map((t) => `sks:${t.step}`) },
  'sk-pat': { title: 'Kalıbı bul', sub: 'Adım → doğru kalıp', keys: () => TEMPLATE.map((t) => `skp:${t.step}`) },
  'sk-model': { title: 'Örnek yazı · bu nasıl denir?', sub: 'Türkçe → Japonca cümle (14 cümle)', keys: () => MODEL.map((_, i) => `skm:${i}`) },
  'sk-type': {
    title: 'Kalıbı yaz',
    sub: 'Bağlaçları ezbere yaz',
    keys: () => [],
    typed: () =>
      [
        ['Görüşünü söylerken: Bence … daha iyi (〜と＿＿＿)', 'と思います', ['思います', 'とおもいます']],
        ['Sebebe başlarken (çünkü)', 'なぜならば', ['なぜなら']],
        ['Sebebin sonu (…dığı için)', 'からです', []],
        ['Örneğe başlarken', 'たとえば', ['例えば']],
        ['Gerçekten de (örnekte)', '実際に', ['じっさいに']],
        ['Karşı görüşü kabul ederken (elbette)', '確かに', ['たしかに']],
        ['Ama (kendi görüşüne dönüş)', 'しかし', []],
        ['Sonuç (bu yüzden)', 'ですから', ['だから']],
      ].map(([q, a, acc], i) => ({ id: `skt:${i}`, mode: 'type' as const, kind: 'Kalıp', prompt: q as string, answer: a as string, accepted: acc as string[] })),
  },
  'sp-next': { title: 'Sıradaki cümle?', sub: 'Konuşmanın akışı', keys: () => SPEECH.slice(0, -1).map((l) => `spn:${l.n}`) },
  'sp-how': { title: 'Bu nasıl denir?', sub: 'Türkçe → konuşmadaki cümle', keys: () => SPEECH.map((l) => `sph:${l.n}`) },
  ...Object.fromEntries(
    BP_SECTIONS.map((sec) => [
      `bp-${sec.id}`,
      {
        title: sec.title,
        sub: sec.sub,
        keys: () => BP.filter((x) => x.sec === sec.id).flatMap((x) => (sec.id === '1' && /[一-鿿]/.test(x.w) ? [`bpr:${x.id}`, `bpc:${x.id}`] : [`bpc:${x.id}`])),
      },
    ]),
  ),
  'bp-mean': { title: 'Anlam (hepsi)', sub: 'Japonca → Türkçe, 74 madde', keys: () => BP.map((x) => `bpm:${x.id}`) },
  'bp-all': { title: 'Genel deneme', sub: 'Tüm bölümler, cümle içinde', keys: () => BP.map((x) => `bpc:${x.id}`) },
  'kg-son': { title: '尊敬語 · karşının eylemi', sub: 'Fiil → saygı biçimi', keys: () => VERBS.map((v, i) => (v.sonkei.length ? `son:${i}` : '')).filter(Boolean) },
  'kg-ken': { title: '謙譲語 · kendi eylemin', sub: 'Fiil → alçakgönüllü biçim', keys: () => VERBS.map((v, i) => (v.kenjo.length ? `ken:${i}` : '')).filter(Boolean) },
  'kg-pol': { title: 'Kibar kelimeler', sub: 'ある→ございます, どこ→どちら…', keys: () => POLITE.map((_, i) => `pol:${i}`) },
  'kg-cv': { title: 'Cümleyi keigo yap (seçmeli)', sub: '15 cümle · 1課 + 2課 alıştırmaları', keys: () => CONVERT.map((c) => `cv:${c.id}`) },
  'kg-type': {
    title: 'Cümleyi keigo yap (yazarak)',
    sub: 'Sınavdaki gibi yaz',
    keys: () => [],
    typed: () =>
      CONVERT.map((c) => ({
        id: `ct:${c.id}`,
        mode: 'type' as const,
        kind: 'Keigo ile yaz',
        prompt: `${c.q}<br><span class="text-ink-soft text-sm">${c.qTr}</span>`,
        answer: kanjiOf(c.answer),
        accepted: [kanaOf(c.answer), ...c.accepted],
        note: c.answer,
      })),
  },
}

/* ── Questions ── */
const steps = RP.flatMap((s) => s.steps.map((st, i) => ({ set: s.id, i, st })))

export function build(key: string): Question {
  const [kind, a, b] = key.split(':') as [string, string, string?]

  if (kind === 'rpn' || kind === 'rph') {
    const set = RP.find((s) => s.id === a)!
    const st = set.steps[Number(b)]!
    const same = set.steps.filter((x) => x !== st)
    const others = pickOthers(same.length >= 3 ? same : steps.map((x) => x.st), (x) => x === st)
    const opts = shuffle([st, ...others])
    const options = opts.map((x) => unmark(x.say))
    const glosses = opts.map((x) => x.tr)
    const explain = `<span class="jp">${st.say}</span><br>${st.tr}${st.tip ? `<br>💡 ${st.tip}` : ''}`
    const stat = { label: `${a}: ${unmark(st.say)}`, path: [`Set ${a}`] }
    if (kind === 'rpn')
      return {
        kind: `Set ${a} · öğretmen der ki`,
        prompt: `${st.cue}<br><span class="text-ink-soft text-base">${st.cueTr}</span><br><span class="text-sm">→ Sen ne dersin?</span>`,
        size: 'text',
        options,
        glosses,
        answer: opts.indexOf(st),
        explain,
        stat,
      }
    return {
      kind: `Set ${a} · bunu Japonca söyle`,
      prompt: st.tr,
      size: 'text',
      options,
      glosses,
      answer: opts.indexOf(st),
      explain,
      stat,
    }
  }

  if (kind === 'bl') {
    const bl = BLANKS.find((x) => x.id === a)!
    // The box word it comes from (めしあがる → めしあがれない) shows as the answer.
    const src = boxSource(bl, bl.box)
    const final = shuffle(bl.box.map((w) => (w === src ? bl.answer : w)))
    if (!final.includes(bl.answer)) final[0] = bl.answer
    return {
      kind: `Kâğıt ${bl.sheet} · （　）`,
      prompt: `${bl.q}<br><span class="text-ink-soft text-base">${bl.tr}</span>`,
      size: 'text',
      options: final,
      answer: final.indexOf(bl.answer),
      explain: `<span class="jp">${bl.q.replace('（　）', `[[${bl.show}]]`)}</span><br>${bl.tr}${bl.note ? `<br>💡 ${bl.note}` : ''}`,
      stat: { label: bl.show, path: [`Kâğıt ${bl.sheet}`] },
    }
  }

  if (kind === 'def') {
    return {
      kind: 'Kâğıt B · tanım',
      prompt: `${DEFINITION.q}<br><span class="text-ink-soft text-base">${DEFINITION.tr}</span>`,
      size: 'text',
      options: DEFINITION.options.map((o) => o.jp),
      glosses: DEFINITION.options.map((o) => o.tr.replace(' ✓', '')),
      answer: DEFINITION.answer,
      explain: DEFINITION.options[DEFINITION.answer]!.tr,
      stat: { label: '{福利厚生費|ふくりこうせいひ}', path: ['Kâğıt B'] },
    }
  }

  if (kind === 'rd' || kind === 'mn') {
    const v = VOCAB.find((x) => x.id === a)!
    const others = pickOthers(VOCAB, (x) => x === v || (kind === 'rd' ? x.reading === v.reading : x.tr === v.tr))
    const opts = shuffle([v, ...others])
    const stat = { label: `${v.ruby} ${v.tr}`, path: ['Kelimeler'] }
    if (kind === 'rd')
      return {
        kind: 'Okunuşu?',
        prompt: v.word,
        size: 'big',
        options: opts.map((x) => x.reading),
        glosses: opts.map((x) => x.tr),
        answer: opts.indexOf(v),
        explain: `<span class="jp">${v.ruby}</span> = ${v.tr}`,
        stat,
      }
    return {
      kind: 'Anlamı?',
      prompt: v.ruby,
      size: 'jp',
      options: opts.map((x) => x.tr),
      glosses: opts.map((x) => x.ruby),
      answer: opts.indexOf(v),
      explain: `<span class="jp">${v.ruby}</span> = ${v.tr}`,
      stat,
    }
  }

  if (kind === 'son' || kind === 'ken') {
    const v = VERBS[Number(a)]!
    const good = kind === 'son' ? v.sonkei : v.kenjo
    const right = good[Math.floor(Math.random() * good.length)]!
    const valid = new Set(good)
    // Traps first: the same verb's other kind, then forms of other verbs.
    const trap = (kind === 'son' ? v.kenjo : v.sonkei).filter((f) => !valid.has(f))
    const pool = VERBS.flatMap((x) => [...x.sonkei, ...x.kenjo]).filter((f) => !valid.has(f) && !trap.includes(f))
    const distract = [...shuffle(trap).slice(0, 2), ...shuffle([...new Set(pool)])].slice(0, 3)
    const opts = shuffle([right, ...distract])
    const glossOf = (f: string) => {
      const owners = VERBS.filter((x) => x.sonkei.includes(f) || x.kenjo.includes(f))
      return owners
        .map((x) => `${kanaOf(x.plain)} (${x.tr}) · ${x.sonkei.includes(f) ? '尊敬語' : '謙譲語'}`)
        .join(' / ')
    }
    return {
      kind: kind === 'son' ? '尊敬語 · karşı taraf yapıyor' : '謙譲語 · ben yapıyorum',
      prompt: `${v.plain}<br><span class="text-ink-soft text-base">${v.tr}</span>`,
      size: 'jp',
      options: opts,
      glosses: opts.map(glossOf),
      answer: opts.indexOf(right),
      explain: `${v.plain} (${v.tr})<br>尊敬語: <span class="jp">${v.sonkei.join('・') || '—'}</span><br>謙譲語: <span class="jp">${v.kenjo.join('・') || '—'}</span>`,
      stat: { label: `${v.plain} ${kind === 'son' ? '尊敬語' : '謙譲語'}`, path: ['Fiiller'] },
    }
  }

  if (kind === 'pol') {
    const p = POLITE[Number(a)]!
    const others = pickOthers(POLITE, (x) => x === p)
    const opts = shuffle([p, ...others])
    return {
      kind: 'Kibar hâli?',
      prompt: `${p.plain}<br><span class="text-ink-soft text-base">${p.tr}</span>`,
      size: 'jp',
      options: opts.map((x) => x.polite),
      glosses: opts.map((x) => `${x.plain} → (${x.tr})`),
      answer: opts.indexOf(p),
      explain: `${p.plain} → <b class="jp">${p.polite}</b>${p.ex ? `<br><span class="jp">${p.ex}</span><br>${p.exTr}` : ''}`,
      stat: { label: `${p.plain} → ${p.polite}`, path: ['Kibar kelimeler'] },
    }
  }

  if (kind === 'sks' || kind === 'skp') {
    const t = TEMPLATE.find((x) => x.step === Number(a))!
    const others = pickOthers(TEMPLATE, (x) => x === t)
    const opts = shuffle([t, ...others])
    const explain = `${t.step}. <span class="jp">${t.name}</span> (${t.nameTr})<br><span class="jp">${t.jp}</span><br>${t.tr}`
    const stat = { label: `${t.step}. ${t.nameTr}`, path: ['Şablon'] }
    if (kind === 'sks')
      return { kind: 'Bu kalıp hangi adımda?', prompt: `${t.jp}<br><span class="text-ink-soft text-base">${t.tr}</span>`, size: 'text', options: opts.map((x) => `${x.step}. ${x.nameTr}`), glosses: opts.map((x) => x.name), answer: opts.indexOf(t), explain, stat }
    return { kind: `${t.step}. adım: ${t.nameTr}`, prompt: t.name, size: 'jp', options: opts.map((x) => x.jp), glosses: opts.map((x) => x.tr), answer: opts.indexOf(t), explain, stat }
  }
  if (kind === 'skm') {
    const m = MODEL[Number(a)]!
    const opts = shuffle([m, ...pickOthers(MODEL, (x) => x === m)])
    return { kind: `Örnek yazı · ${m.step}. adım`, prompt: m.tr, size: 'text', options: opts.map((x) => x.jp), glosses: opts.map((x) => x.tr), answer: opts.indexOf(m), explain: `<span class="jp">${m.jp}</span><br>${m.tr}`, stat: { label: m.jp, path: ['Örnek yazı'] } }
  }
  if (kind === 'spn' || kind === 'sph') {
    const n = Number(a)
    const cur = SPEECH.find((l) => l.n === n)!
    const target = kind === 'spn' ? SPEECH.find((l) => l.n === n + 1)! : cur
    const opts = shuffle([target, ...pickOthers(SPEECH, (x) => x === target || x === cur)])
    const explain = `<span class="jp">${target.jp}</span><br>${target.tr}`
    const stat = { label: `${target.n}. ${target.tr}`, path: [SECTION_TR[target.section] ?? target.section] }
    if (kind === 'spn')
      return { kind: `Konuşma · ${n}. cümleden sonra`, prompt: `${cur.jp}<br><span class="text-ink-soft text-base">${cur.tr}</span><br><span class="text-sm">→ Sonra ne diyorsun?</span>`, size: 'text', options: opts.map((x) => x.jp), glosses: opts.map((x) => x.tr), answer: opts.indexOf(target), explain, stat }
    return { kind: `Konuşma · ${SECTION_TR[cur.section] ?? ''}`, prompt: cur.tr, size: 'text', options: opts.map((x) => x.jp), glosses: opts.map((x) => x.tr), answer: opts.indexOf(cur), explain, stat }
  }

  if (kind === 'bpr' || kind === 'bpc' || kind === 'bpm') {
    const it = BP.find((x) => x.id === a)!
    const mark = (x: typeof it) => /\[\[(.+?)\]\]/.exec(x.ex)?.[1] ?? x.w
    const same = BP.filter((x) => x.sec === it.sec)
    const pool = same.length >= 4 ? same : BP
    const opts = shuffle([it, ...pickOthers(pool, (x) => x === it || mark(x) === mark(it))])
    const explain = `<span class="jp">${it.w}</span>（${it.r}）= ${it.tr}<br><span class="jp">${it.ex}</span><br>${it.exTr}${it.note ? `<br>💡 <span class="jp">${it.note}</span>` : ''}`
    const stat = { label: `${it.w} ${it.tr}`, path: [`Bölüm ${it.sec}`] }
    if (kind === 'bpr')
      return { kind: 'Okunuşu?', prompt: kanjiOf(it.w), size: 'big', options: opts.map((x) => x.r), glosses: opts.map((x) => x.tr), answer: opts.indexOf(it), explain, stat }
    if (kind === 'bpm')
      return { kind: 'Anlamı?', prompt: it.w, size: 'jp', options: opts.map((x) => x.tr), glosses: opts.map((x) => x.w), answer: opts.indexOf(it), explain, stat }
    return {
      kind: `Bölüm ${it.sec} · （　）`,
      prompt: `${it.ex.replace(/\[\[.+?\]\]/, '（　）')}<br><span class="text-ink-soft text-base">${it.exTr}</span>`,
      size: 'text',
      options: opts.map(mark),
      glosses: opts.map((x) => x.tr),
      answer: opts.indexOf(it),
      explain,
      stat,
    }
  }

  // cv
  const c = CONVERT.find((x) => x.id === a)!
  const opts = shuffle([{ jp: c.answer, why: `✓ ${c.qTr}` }, ...c.wrong])
  return {
    kind: 'Keigo ile söyle',
    prompt: `${c.q}<br><span class="text-ink-soft text-base">${c.qTr}</span>`,
    size: 'text',
    options: opts.map((o) => o.jp),
    glosses: opts.map((o) => o.why),
    answer: opts.findIndex((o) => o.jp === c.answer),
    explain: `<span class="jp">${c.answer}</span><br>${c.wrong.map((w) => `✗ <span class="jp">${w.jp}</span> — ${w.why}`).join('<br>')}`,
    stat: { label: c.answer, path: ['Çeviri'] },
  }
}
export const labelOf = (key: string) => build(key).stat?.label ?? key
