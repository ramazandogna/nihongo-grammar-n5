<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate, RouterLink, useRoute, useRouter } from 'vue-router'
import { BaseBadge, BaseButton, BaseCard, CircularProgress, SegmentedControl } from 'rei-kit'
import { CalendarDays, Check, ChevronRight, CircleAlert, Hourglass, Info, ListChecks, RotateCcw } from 'lucide-vue-next'

import JpText from '@/components/JpText.vue'
import LeaveTestSheet from '@/components/LeaveTestSheet.vue'
import MasteryQuiz from '@/components/MasteryQuiz.vue'
import RevealText from '@/components/RevealText.vue'
import SiteLayout from '@/components/SiteLayout.vue'
import StudyHeader from '@/components/StudyHeader.vue'
import MissingCard from '@/components/chukyu/MissingCard.vue'
import RolePlay from '@/components/chukyu/RolePlay.vue'
import Sakubun from '@/components/chukyu/Sakubun.vue'
import Speech from '@/components/chukyu/Speech.vue'
import TypedQuiz from '@/components/chukyu/TypedQuiz.vue'
import Worksheet from '@/components/chukyu/Worksheet.vue'
import { usePage } from '@/lib/page'
import { accuracy, loadHistory, loadRun } from '@/lib/quiz-store'
import { rubyWord } from '@/lib/ruby'
import { toTop } from '@/lib/scroll'
import { dayKey, logSession } from '@/lib/study-log'
import {
  DATA,
  EXAMS,
  ITEMS,
  SHEET_TITLE,
  SKILL_TR,
  examById,
  examSets,
  hasSheets,
  readinessIds,
  sheetIds,
  type Dialogue,
  type QuizSet,
} from './content'
import {
  daysUntil,
  examOf,
  getProgress,
  mistakes,
  nextExamDay,
  prioritize,
  progressTick,
  readiness,
  recordResults,
  saveReadiness,
  togglePlan,
  type Progress,
} from './lib'

/**
 * 中級I 期末試験: the school's term-end exams (14–18 Dec) as one module —
 * the calendar with a countdown and the study plan on top, and a prep page
 * per exam (?exam=<id>) with its tabs: learn, paper mode (the teacher's
 * worksheets), the special screen (role-play / essay / speech) and tests on
 * the site's own engine. Missing content gets an empty prep card.
 *
 * Where the reader is lives in the URL (?exam=…&tab=…&set=…), so the phone's
 * back button steps up one level: test → exam → calendar.
 */
usePage('/chukyu1/')

/* ── Client-only state (prerendered HTML has no progress and no "today") ── */
const mounted = ref(false)
const today = ref('')
const EMPTY: Progress = { per_item: {}, per_day: {}, per_exam: {}, plan_done: {} }
const prog = computed<Progress>(() => (progressTick.value, mounted.value ? getProgress() : EMPTY))
onMounted(() => {
  today.value = dayKey()
  mounted.value = true
  // Keep progress_schema.per_exam.readiness_percent current for every exam.
  const p = getProgress()
  for (const e of EXAMS) {
    const ids = readinessIds(e.id)
    if (ids.length && (p.per_exam[e.id]?.readiness_percent ?? -1) !== readiness(p, ids)) saveReadiness(e.id, ids)
  }
})

/* ── URL-kept navigation (as on the past-paper page) ── */
const route = useRoute()
const router = useRouter()
const qs = (k: string) => (typeof route.query[k] === 'string' ? (route.query[k] as string) : null)
type Q = Partial<Record<'exam' | 'tab' | 'set', string>>
function go(q: Q, replace = false) {
  const query = Object.fromEntries(Object.entries(q).filter(([, v]) => v))
  const target = router.resolve({ query }).fullPath
  if (!replace && window.history.state?.back === target) router.back()
  else if (replace) void router.replace({ query })
  else void router.push({ query })
}
const exam = computed(() => examById(qs('exam')))
/** The grammar exam's prep (the teacher's list) lives in the exam-apps page: opening it goes there. */
function openExam(id: string | null) {
  if (id === 'bunpo_goi_oct') return void router.push({ path: '/is-sinavi/', query: { app: 'bunpo' } })
  go({ exam: id ?? undefined })
}
watch(
  () => qs('exam'),
  (id) => {
    if (id === 'bunpo_goi_oct') void router.replace({ path: '/is-sinavi/', query: { app: 'bunpo' } })
  },
  { immediate: true },
)

type Tab = 'learn' | 'practice' | 'exam' | 'test'
const SPECIAL: Record<string, string> = {
  biz_roleplay: 'Rol yapma',
  sakubun_ikenbun: 'Kompozisyon',
  speech_jikan: 'Konuşma',
}
const LEARN = new Set(['biz_kijutsu', 'biz_achievement', 'biz_roleplay'])
const tabs = computed(() => {
  const e = exam.value
  if (!e || e.data_status === 'missing') return []
  const t: { value: Tab; label: string }[] = []
  if (SPECIAL[e.id]) t.push({ value: 'exam', label: SPECIAL[e.id]! })
  if (LEARN.has(e.id)) t.push({ value: 'learn', label: 'Öğren' })
  if (hasSheets(e.id)) t.push({ value: 'practice', label: 'Kâğıt' })
  if (examSets(e.id).length) t.push({ value: 'test', label: 'Test' })
  return t
})
const tab = computed<Tab>({
  get: () => tabs.value.find((t) => t.value === qs('tab'))?.value ?? tabs.value[0]?.value ?? 'learn',
  set: (v) => go({ exam: qs('exam') ?? undefined, tab: v }, true),
})

/* ── Leaving a running test asks first (the choice tests resume anyway) ── */
const pendingLeave = ref<string | null>(null)
let leaveOk = false
let runDone = false
function guard(to: { query: Record<string, unknown>; fullPath: string; path: string }) {
  const inSet = !!qs('set')
  const stays = to.path === route.path && to.query.set === qs('set')
  if (!inSet || stays || leaveOk || runDone) {
    leaveOk = false
    return true
  }
  pendingLeave.value = to.fullPath
  return false
}
onBeforeRouteUpdate(guard)
onBeforeRouteLeave(guard)
function confirmLeave() {
  const to = pendingLeave.value
  pendingLeave.value = null
  if (!to) return
  leaveOk = true
  if (window.history.state?.back === to) router.back()
  else void router.push(to)
}
function closeSet() {
  go({ exam: qs('exam') ?? undefined, tab: 'test' })
}

watch(
  () => [qs('exam'), qs('tab'), qs('set')],
  () => toTop(),
)

/* ── Calendar ── */
const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
const dateTr = (k: string) => `${Number(k.slice(8))} ${MONTHS[Number(k.slice(5, 7)) - 1]}`
const next = computed(() => (today.value ? nextExamDay(DATA.calendar, today.value) : null))
const whenTr = (date: string) => {
  if (!today.value) return ''
  const n = daysUntil(date, today.value)
  return n < 0 ? 'geçti' : n === 0 ? 'bugün' : n === 1 ? 'yarın' : `${n} gün sonra`
}
const lastExamDay = DATA.calendar.filter((d) => d.exams.length).at(-1)?.date ?? ''

/** Readiness (0–100) of an exam, null when it has nothing to test yet. */
function ready(id: string): number | null {
  const ids = readinessIds(id)
  return ids.length ? readiness(prog.value, ids) : null
}
const rp = (id: string) => examOf(structuredClone(prog.value), id)

/** Today's study, for "Bugün çalıştım mı?". */
const todayLog = computed(() => (today.value ? prog.value.per_day[today.value] : undefined))
const titleOf = (id: string) => examById(id)?.title_tr ?? id

/* ── Study plan ── */
const planDone = (date: string, i: number) => (prog.value.plan_done[date] ?? []).includes(i)
const planCount = (date: string) => (prog.value.plan_done[date] ?? []).length

/* ── Exam page: learn ── */
const learnTabs = computed(() => {
  const id = exam.value?.id
  if (id === 'biz_roleplay')
    return [
      { value: 'patterns', label: 'Kalıplar' },
      { value: 'rules', label: 'Kurallar' },
    ]
  const t = [
    { value: 'vocab', label: 'Kelime' },
    { value: 'keigo', label: 'Keigo' },
    { value: 'rules', label: 'Kurallar' },
  ]
  if (id === 'biz_achievement') t.push({ value: 'dialogue', label: 'Diyalog' })
  return t
})
const learnPart = ref('vocab')
watch(
  learnTabs,
  (t) => {
    if (!t.some((x) => x.value === learnPart.value)) learnPart.value = t[0]!.value
  },
  { immediate: true },
)
/** A dialogue line: the bracketed blank highlighted. */
const lineText = (s: string) => s.replace(/［(.+?)］/g, '[[$1]]')
const dialogues = Object.entries(DATA.dialogues) as [string, Dialogue][]

/* ── Exam page: role-play sets ── */
const rolePlaySets = computed(() => {
  const e = examById('biz_roleplay')
  return (e?.scope ?? []).map((s) => {
    const dlg = dialogues.find(([, d]) => d.roleplay_set === s.set)?.[1]
    const play = Object.values(DATA.roleplays).find((r) => r.set === s.set)
    return {
      id: s.set as 'A' | 'B' | 'C',
      label: s.topic_tr ?? `Set ${s.set}`,
      status: s.data_status,
      dialogue: dlg,
      roleplay: play,
    }
  })
})
const rpcQuestions = ((DATA.roleplays.rp_c as { listening_questions?: { q: string; a: string; status: string }[] } | undefined)?.listening_questions ?? [])
const selfCheck = (DATA.roleplays.rp_b_restaurant?.self_check_jp as string[] | undefined) ?? []

/* ── Exam page: paper mode ── */
const SHEETS = Object.keys(DATA.worksheets)
const sheet = ref(SHEETS[0]!)
let sheetStart = Date.now()
watch(sheet, () => (sheetStart = Date.now()))
const sheetScore = (k: string) => {
  const ids = sheetIds(k)
  const seen = ids.filter((id) => prog.value.per_item[id])
  return seen.length ? `${ids.filter((id) => prog.value.per_item[id]?.last_ok).length}/${ids.length}` : null
}
function onSheet(results: { n: number; ok: boolean }[]) {
  const e = exam.value
  if (!e) return
  const minutes = Math.min(90, Math.max(1, Math.round((Date.now() - sheetStart) / 60000)))
  const right = results.filter((r) => r.ok).length
  recordResults(e.id, results.map((r) => ({ id: `ws:${sheet.value}:${r.n}`, ok: r.ok })), minutes)
  saveReadiness(e.id, readinessIds(e.id))
  logSession({ kind: 'worksheet', exam: e.id, minutes, correct: right, total: results.length })
  sheetStart = Date.now()
}

/* ── Exam page: tests ── */
const storageKey = (examId: string, setId: string) => `chukyu1:${examId}:${setId}`
/** Mistakes come first: for the 18 Dec achievement test, those of the 14 Dec written test lead. */
const firstExam = (id: string) => (id === 'biz_achievement' ? 'biz_kijutsu' : undefined)
function mistakeSets(examId: string, p: Progress): (QuizSet & { lead: number })[] {
  const base = examSets(examId)
  const first = firstExam(examId)
  const of = (engine: QuizSet['engine']) => [...new Set(base.filter((s) => s.engine === engine).flatMap((s) => s.ids))]
  const out: (QuizSet & { lead: number })[] = []
  for (const engine of ['choice', 'typed'] as const) {
    const ids = mistakes(p, of(engine), first, today.value || dayKey())
    if (!ids.length) continue
    const lead = first ? ids.filter((id) => p.per_item[id]?.exam === first && !p.per_item[id]?.last_ok).length : 0
    out.push({
      id: `wrong-${engine === 'choice' ? 'c' : 't'}`,
      title: `${first ? '14 Aralık yanlışları önce' : 'Önce yanlışlar'} · ${engine === 'choice' ? 'seçmeli' : 'yazmalı'}`,
      sub: first
        ? `Yazılı sınavda (14 Aralık) yanlış yaptığın ${lead} soru en başta, sonra diğer yanlışlar ve tekrar zamanı gelenler`
        : 'Son cevabı yanlış olanlar ve tekrar zamanı gelenler',
      engine,
      ids,
      lead,
    })
  }
  return out
}
const sets = computed(() => {
  const e = exam.value
  if (!e) return []
  return [...mistakeSets(e.id, prog.value), ...examSets(e.id).map((s) => ({ ...s, lead: 0 }))]
})
function lastScore(key: string): string | null {
  if (!mounted.value) return null
  void progressTick.value
  const h = loadHistory(key)
  return h.length ? `son %${accuracy(h[h.length - 1]!)} · ${h.length} deneme` : null
}
const hasRun = (key: string) => mounted.value && !!loadRun(key)

/** The test open now, its items fixed when it opened (so recording results does not reshuffle it). */
const running = ref<QuizSet | null>(null)
const runKey = ref(0)
let startedAt = Date.now()
function openRun() {
  const e = exam.value
  const id = qs('set')
  runDone = false
  if (!e || !id || typeof window === 'undefined') {
    running.value = null
    return
  }
  const p = getProgress()
  const s = [...mistakeSets(e.id, p), ...examSets(e.id)].find((x) => x.id === id)
  running.value = s ? { ...s, ids: s.engine === 'typed' ? prioritize(p, s.ids, firstExam(e.id), dayKey()) : s.ids } : null
  startedAt = Date.now()
  runKey.value++
}
watch(() => [qs('exam'), qs('set')], openRun)
onMounted(openRun)
function openSet(id: string) {
  go({ exam: qs('exam') ?? undefined, tab: 'test', set: id })
}

const labelOf = (id: string) => ITEMS.get(id)?.label ?? id
const buildOf = (id: string) => {
  const it = ITEMS.get(id)
  return it?.kind === 'choice' ? it.build() : { prompt: id, options: ['—'], answer: 0 }
}
const typedItems = computed(() =>
  (running.value?.ids ?? []).flatMap((id) => {
    const it = ITEMS.get(id)
    return it?.kind === 'typed' ? [it.typed] : []
  }),
)
function complete(results: { id: string; ok: boolean }[], tries: number, wrong: number) {
  const e = exam.value
  if (!e) return
  runDone = true
  const minutes = Math.min(90, Math.max(1, Math.round((Date.now() - startedAt) / 60000)))
  recordResults(e.id, results, minutes)
  saveReadiness(e.id, readinessIds(e.id))
  logSession({ kind: 'quiz', exam: e.id, minutes, correct: tries - wrong, total: tries })
}
/** MasteryQuiz files the run in its history right after `finish`: read the misses from there. */
function onChoiceFinish() {
  const e = exam.value
  const s = running.value
  if (!e || !s) return
  const key = storageKey(e.id, s.id)
  queueMicrotask(() => {
    const last = loadHistory(key).at(-1)
    const missed = new Set((last?.misses ?? []).map((m) => m.label))
    complete(
      s.ids.map((id) => ({ id, ok: !missed.has(labelOf(id)) })),
      last?.tries ?? s.ids.length,
      last?.wrong ?? 0,
    )
  })
}

const statusBadge = (s: string | undefined) =>
  !s ? null : s === 'missing' ? { tone: 'warning' as const, text: 'Veri eksik' } : s.startsWith('inferred') ? { tone: 'warning' as const, text: 'tahmini cevap' } : null
</script>

<template>
  <SiteLayout>
    <!-- ── A test running ── -->
    <template v-if="exam && running">
      <StudyHeader :title="running.title" :sub="`${exam.title_tr} · her soru 2 kez doğru bilinene kadar`" @back="closeSet" />
      <p
        v-if="running.id.startsWith('wrong') && exam.id === 'biz_achievement'"
        class="rounded-control border-primary bg-muted mb-3 border-s-4 px-3 py-2 text-[15px]"
      >
        14 Aralık yazılı sınavında (記述) yanlış yaptığın sorular önce geliyor.
      </p>
      <MasteryQuiz
        v-if="running.engine === 'choice'"
        :key="`m${runKey}`"
        :pool="running.ids"
        :build="buildOf"
        :label="labelOf"
        :storage-key="storageKey(exam.id, running.id)"
        @finish="onChoiceFinish"
      >
        <template #actions>
          <BaseButton variant="ghost" @click="closeSet">Testlere dön</BaseButton>
        </template>
      </MasteryQuiz>
      <TypedQuiz
        v-else
        :key="`t${runKey}`"
        :items="typedItems"
        :storage-key="storageKey(exam.id, running.id)"
        @finish="(r, t) => complete(r, t.tries, t.wrong)"
      >
        <template #actions>
          <BaseButton variant="ghost" @click="closeSet">Testlere dön</BaseButton>
        </template>
      </TypedQuiz>
    </template>

    <!-- ── One exam's prep page ── -->
    <template v-else-if="exam">
      <StudyHeader
        v-if="tabs.length"
        v-model="tab"
        :title="exam.title_jp"
        :sub="`${dateTr(exam.date)} ${exam.weekday_tr} · ${exam.title_tr}`"
        :tabs="tabs"
        @back="openExam(null)"
      />
      <StudyHeader v-else :title="exam.title_jp" :sub="`${dateTr(exam.date)} ${exam.weekday_tr}`" @back="openExam(null)" />

      <!-- The exam at a glance -->
      <details class="surface rounded-card mb-4 px-4 py-3" :open="!tabs.length">
        <summary class="flex cursor-pointer list-none flex-wrap items-center gap-x-2 font-semibold">
          <Info class="text-primary size-4 shrink-0" aria-hidden="true" />
          <span class="min-w-0 flex-1">{{ exam.title_tr }}</span>
          <span class="text-ink-soft basis-full ps-6 text-sm font-normal">{{ dateTr(exam.date) }} · {{ whenTr(exam.date) }}</span>
        </summary>
        <div class="mt-2 grid gap-2 text-[15px]">
          <p class="flex flex-wrap gap-1.5">
            <BaseBadge tone="primary">{{ SKILL_TR[exam.skill] ?? exam.skill }}</BaseBadge>
            <BaseBadge v-if="statusBadge(exam.data_status)" :tone="statusBadge(exam.data_status)!.tone">{{
              statusBadge(exam.data_status)!.text
            }}</BaseBadge>
          </p>
          <p><b>Biçim:</b> {{ exam.format_tr }}</p>
          <ul v-if="exam.scope" class="grid gap-1.5">
            <li v-for="s in exam.scope" :key="s.set" class="bg-muted rounded-control px-3 py-2">
              <b>Set {{ s.set }}</b>
              <span v-if="s.lesson" class="jp"> · {{ s.lesson }}</span>
              <BaseBadge v-if="s.data_status === 'missing'" tone="warning" class="ms-1">Veri eksik</BaseBadge>
              <JpText v-if="s.textbook" :text="s.textbook" as="span" class="text-ink-soft block text-sm" />
              <span class="block">{{ s.topic_tr }}</span>
            </li>
          </ul>
          <div v-if="exam.pass_criteria_jp" class="grid gap-1">
            <p class="font-semibold">Geçme ölçütleri</p>
            <JpText v-for="c in exam.pass_criteria_jp" :key="c" :text="`・${c}`" as="p" class="leading-[2]" />
          </div>
        </div>
      </details>

      <!-- Missing content: an empty prep card the learner can fill -->
      <template v-if="!tabs.length">
        <MissingCard :exam-id="exam.id" :title="exam.title_jp" :format-tr="exam.format_tr" :strategy="exam.strategy_tr" />
        <BaseCard v-if="exam.id === 'bunpo_goi_oct'" class="mt-4">
          <p class="text-[15px]">İçerik gelene kadar sitedeki N3 dilbilgisi ile tekrar yapabilirsin:</p>
          <div class="mt-2 flex flex-wrap gap-2">
            <BaseButton as="router-link" to="/n3-final/" variant="secondary" size="sm">N3 Final Gramer</BaseButton>
            <BaseButton as="router-link" to="/n3-acil/" variant="secondary" size="sm">N3 Gramer Hapları</BaseButton>
          </div>
        </BaseCard>
      </template>

      <!-- Special screen -->
      <template v-else-if="tab === 'exam'">
        <RolePlay
          v-if="exam.id === 'biz_roleplay'"
          :sets="rolePlaySets"
          :pass-criteria="exam.pass_criteria_jp ?? []"
          :self-check="selfCheck"
        />
        <!-- P27 listening questions (set C) -->
        <BaseCard v-if="exam.id === 'biz_roleplay' && rpcQuestions.length" class="mt-4">
          <p class="mb-2 font-bold">C · P27 聞いて答えましょう</p>
          <ol class="grid gap-2">
            <li v-for="(q, i) in rpcQuestions" :key="i" class="bg-muted rounded-control px-3 py-2">
              <JpText :text="`${i + 1}. ${q.q}`" as="p" class="leading-[2]" />
              <p class="text-[15px]">→ <RevealText :text="q.a" />
                <BaseBadge v-if="q.status === 'inferred'" tone="warning" class="ms-1">tahmini cevap</BaseBadge>
              </p>
            </li>
          </ol>
        </BaseCard>
        <Sakubun v-else-if="exam.id === 'sakubun_ikenbun'" :sakubun="DATA.sakubun" />
        <Speech v-else-if="exam.id === 'speech_jikan'" :speech="DATA.speech" />
      </template>

      <!-- Learn -->
      <div v-else-if="tab === 'learn'" :key="tab" class="learn-open">
        <SegmentedControl v-model="learnPart" :options="learnTabs" class="mb-4" />

        <ul v-if="learnPart === 'vocab'" class="grid gap-2">
          <li v-for="(v, i) in DATA.vocab" :key="v.id" :style="{ '--stagger': i }" class="learn-card surface rounded-card min-w-0 px-4 py-3">
            <div class="flex flex-wrap items-baseline gap-x-3">
              <span class="jp text-2xl leading-[2.1]" lang="ja" v-html="rubyWord(v.word, v.reading)" />
              <span class="text-[15px] font-semibold">{{ v.meaning_tr }}</span>
            </div>
            <JpText v-if="v.example" :text="v.example" as="p" class="text-ink-soft text-[15px] leading-[2.1]" />
          </li>
        </ul>

        <div v-else-if="learnPart === 'keigo'" class="grid gap-4">
          <section>
            <h2 class="mb-2 font-bold">Keigo fiilleri <span class="text-ink-soft text-sm font-normal">尊敬語 karşı taraf · 謙譲語 kendin</span></h2>
            <ul class="grid gap-2">
              <li v-for="(v, i) in DATA.keigo_verbs" :key="v.plain" :style="{ '--stagger': i }" class="learn-card surface rounded-card min-w-0 px-4 py-3">
                <p class="jp text-primary text-xl font-bold" lang="ja">{{ v.plain }}</p>
                <dl class="mt-1 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1">
                  <template v-if="v.sonkei.length">
                    <dt class="jp text-ink-soft pt-1 text-sm">尊敬語</dt>
                    <dd><JpText :text="v.sonkei.join('、')" class="text-lg leading-[2]" /></dd>
                  </template>
                  <template v-if="v.kenjo.length">
                    <dt class="jp text-ink-soft pt-1 text-sm">謙譲語</dt>
                    <dd><JpText :text="v.kenjo.join('、')" class="text-lg leading-[2]" /></dd>
                  </template>
                </dl>
                <JpText v-for="ex in v.examples" :key="ex" :text="`・${ex}`" as="p" class="text-ink-soft text-[15px] leading-[2]" />
              </li>
            </ul>
          </section>
          <section v-for="[title, list] in ([['丁寧語', DATA.teineigo], ['Kibar sözcükler', DATA.polite_words]] as const)" :key="title">
            <h2 class="mb-2 font-bold">{{ title }}</h2>
            <ul class="surface rounded-card divide-hair divide-y">
              <li v-for="t in list" :key="t.plain" class="px-4 py-2">
                <p class="jp text-lg" lang="ja">{{ t.plain }} → <b class="text-primary" v-html="rubyWord(t.polite, t.polite)" /></p>
                <JpText v-if="t.example" :text="t.example" as="p" class="text-ink-soft text-[15px] leading-[2]" />
              </li>
            </ul>
          </section>
        </div>

        <div v-else-if="learnPart === 'rules'" class="grid gap-2">
          <BaseCard v-for="(r, i) in DATA.keigo_rules" :key="r.id" class="learn-card" :style="{ '--stagger': i }">
            <JpText :text="r.type" as="p" class="font-bold" />
            <p class="jp bg-muted rounded-control my-2 px-3 py-1.5 text-lg" lang="ja">{{ r.pattern }}</p>
            <JpText v-for="ex in r.examples" :key="ex" :text="`・${ex}`" as="p" class="text-[15px] leading-[2.1]" />
            <p v-if="r.tip_tr" class="text-ink-soft mt-1 text-sm">{{ r.tip_tr }}</p>
          </BaseCard>
        </div>

        <ul v-else-if="learnPart === 'patterns'" class="grid gap-2">
          <li v-for="(p, i) in DATA.business_patterns" :key="p.id" :style="{ '--stagger': i }" class="learn-card surface rounded-card min-w-0 px-4 py-3">
            <JpText :text="p.jp" as="p" class="text-lg leading-[2.1]" />
            <p class="text-[15px] font-semibold">{{ p.tr }}</p>
            <p v-if="p.use_tr" class="text-ink-soft text-sm">{{ p.use_tr }}</p>
          </li>
        </ul>

        <div v-else class="grid gap-4">
          <BaseCard v-for="([id, d], i) in dialogues" :key="id" class="learn-card" :style="{ '--stagger': i }">
            <JpText :text="d.title_jp" as="h2" class="font-bold" />
            <p class="text-ink-soft mt-1 text-sm">
              <template v-for="(r, s) in d.roles" :key="s"><b>{{ s }}</b> = <JpText :text="r" /> </template>
            </p>
            <ol class="mt-3 grid gap-2">
              <li v-for="(l, li) in d.lines" :key="li" class="flex gap-2">
                <span class="bg-muted grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold">{{ l.s }}</span>
                <div class="min-w-0">
                  <JpText :text="lineText(l.jp)" as="p" class="text-[1.1rem] leading-[2.2]" />
                  <span v-if="l.inferred" class="bg-warning/15 text-warning rounded-full px-2 py-0.5 text-xs font-semibold"
                    >tahmini cevap</span
                  >
                </div>
              </li>
            </ol>
            <p v-if="d.note_tr" class="text-ink-soft mt-3 text-sm">{{ d.note_tr }}</p>
          </BaseCard>
        </div>
      </div>

      <!-- Paper mode -->
      <template v-else-if="tab === 'practice'">
        <p class="text-ink-soft mb-2 text-sm">Öğretmenin çalışma kâğıtları, birebir. Boşluğa dokun, kutudan kelimeyi seç.</p>
        <div class="mb-4 flex flex-wrap gap-2" role="group" aria-label="Çalışma kâğıdı">
          <button
            v-for="k in SHEETS"
            :key="k"
            type="button"
            class="control focus-ring rounded-control press px-3 py-1.5 text-sm font-semibold [--control-border-width:2px]"
            :class="sheet === k ? 'ring-primary ring-2' : ''"
            :aria-pressed="sheet === k"
            @click="sheet = k"
          >
            <span class="jp">{{ SHEET_TITLE[k] ?? k }}</span>
            <span v-if="sheetScore(k)" class="text-positive ms-1 tabular-nums">{{ sheetScore(k) }}</span>
          </button>
        </div>
        <Worksheet :key="sheet" :sheet="DATA.worksheets[sheet]!" :title="SHEET_TITLE[sheet] ?? sheet" @checked="onSheet" />
      </template>

      <!-- Tests -->
      <template v-else>
        <div class="mb-4 flex items-center gap-3">
          <CircularProgress v-if="ready(exam.id) !== null" :value="ready(exam.id)!" label="Hazırlık" size="md" show-value class="shrink-0" />
          <p class="text-ink-soft text-sm">
            Hazırlık: son cevabı doğru olan soru / bu sınavın bütün soruları. Yanlış yaptıkların bir sonraki oturumda önce gelir.
          </p>
        </div>
        <div class="grid gap-3">
          <BaseCard
            v-for="s in sets"
            :key="s.id"
            interactive
            as="button"
            class="text-start"
            :class="s.id.startsWith('wrong') ? 'border-negative border-s-4' : ''"
            @click="openSet(s.id)"
          >
            <div class="flex items-center gap-2">
              <RotateCcw v-if="s.id.startsWith('wrong')" class="text-negative size-4 shrink-0" aria-hidden="true" />
              <p class="min-w-0 flex-1 font-bold">{{ s.title }}</p>
              <span class="text-ink-soft shrink-0 text-sm tabular-nums">{{ s.ids.length }} soru</span>
              <ChevronRight class="text-ink-soft size-4 shrink-0" aria-hidden="true" />
            </div>
            <p class="text-ink-soft text-sm">{{ s.sub }}</p>
            <p v-if="hasRun(storageKey(exam.id, s.id)) || lastScore(storageKey(exam.id, s.id))" class="mt-1 text-sm">
              <span v-if="hasRun(storageKey(exam.id, s.id))" class="text-primary font-semibold">devam ediyor · </span>
              <span class="text-ink-soft">{{ lastScore(storageKey(exam.id, s.id)) }}</span>
            </p>
          </BaseCard>
        </div>
      </template>
    </template>

    <!-- ── Calendar ── -->
    <template v-else>
      <section class="py-6 text-center">
        <p class="font-jp text-primary text-5xl leading-none" aria-hidden="true">期末試験</p>
        <h1 class="mt-3 text-xl font-bold"><JpText :text="DATA.meta.title" /></h1>
        <p class="text-ink-soft mt-1 text-sm"><JpText :text="`${DATA.meta.school} · ${DATA.meta.class} · ${DATA.meta.teacher}`" /></p>
      </section>

      <RouterLink
        to="/is-sinavi/"
        class="bg-primary text-on-primary rounded-card focus-ring press lift mb-3 flex items-center gap-3 p-4"
      >
        <span class="font-jp rounded-control grid size-11 shrink-0 place-items-center bg-white/20 text-xl" aria-hidden="true">話</span>
        <span class="min-w-0 flex-1">
          <span class="block font-bold">İş Japoncası · 3 sınav</span>
          <span class="block text-sm opacity-90">Rol yapma · Yazılı · Keigo · Kompozisyon · Konuşma</span>
        </span>
        <ChevronRight class="size-5 shrink-0 opacity-80" aria-hidden="true" />
      </RouterLink>

      <!-- Countdown -->
      <BaseCard class="border-primary mb-3 border-s-4">
        <div class="flex items-start gap-3">
          <Hourglass class="text-primary mt-1 size-5 shrink-0" aria-hidden="true" />
          <div class="min-w-0 flex-1">
            <template v-if="!mounted">
              <p class="font-bold">Sınav haftası: {{ dateTr(DATA.meta.exam_week.start) }} – {{ dateTr(DATA.meta.exam_week.end) }}</p>
            </template>
            <template v-else-if="next">
              <p class="text-lg font-bold">
                Sıradaki sınav:
                <span class="text-primary">{{ next.days === 0 ? 'bugün!' : next.days === 1 ? 'yarın' : `${next.days} gün kaldı` }}</span>
              </p>
              <p class="text-ink-soft text-sm">{{ dateTr(next.day.date) }} {{ next.day.weekday_tr }}</p>
              <ul class="mt-1 grid gap-0.5">
                <li v-for="e in next.day.exams" :key="e.id">
                  <button type="button" class="focus-ring rounded-control text-start underline-offset-2 hover:underline" @click="openExam(e.id)">
                    <JpText :text="e.title_jp" class="font-semibold" /> <span class="text-ink-soft text-sm">· {{ e.title_tr }}</span>
                  </button>
                </li>
              </ul>
            </template>
            <p v-else class="font-bold">Sınavlar bitti ({{ dateTr(lastExamDay) }}). Emeğine sağlık!</p>
          </div>
        </div>
      </BaseCard>

      <!-- Did I study today? -->
      <BaseCard class="mb-3">
        <p class="flex items-center gap-2 font-bold">
          <component :is="todayLog?.studied ? Check : CircleAlert" class="size-5 shrink-0" :class="todayLog?.studied ? 'text-positive' : 'text-warning'" aria-hidden="true" />
          {{ todayLog?.studied ? 'Bugün çalıştın' : 'Bugün henüz bu sınavlara çalışmadın' }}
        </p>
        <p v-if="todayLog?.studied" class="text-ink-soft mt-1 text-sm">
          {{ todayLog.minutes }} dk
          <template v-if="todayLog.total"> · {{ todayLog.items_done }} soru · %{{ Math.round(todayLog.accuracy * 100) }} doğru</template>
          · {{ todayLog.exam_ids_touched.map(titleOf).join(', ') }}
        </p>
      </BaseCard>

      <details class="surface rounded-card mb-6 px-4 py-3">
        <summary class="flex cursor-pointer list-none items-center gap-2 font-semibold">
          <CircleAlert class="text-warning size-4 shrink-0" aria-hidden="true" /> Önemli notlar
        </summary>
        <ul class="mt-2 grid gap-1.5 text-[15px]">
          <li v-for="n in DATA.meta.important_notes" :key="n"><JpText :text="`・${n}`" /></li>
        </ul>
      </details>

      <!-- Timeline -->
      <h2 class="mb-3 flex items-center gap-2 text-lg font-bold"><CalendarDays class="size-5" aria-hidden="true" /> Sınav takvimi</h2>
      <ol class="grid gap-4">
        <li
          v-for="d in DATA.calendar"
          :key="d.date"
          class="border-hair relative border-s-2 ps-4"
          :class="mounted && d.date < today ? 'opacity-60' : ''"
        >
          <span
            class="absolute -start-[7px] top-1.5 size-3 rounded-full"
            :class="mounted && d.date === today ? 'bg-primary ring-primary/30 ring-4' : d.exams.length ? 'bg-primary' : 'bg-hair'"
            aria-hidden="true"
          />
          <p class="font-bold">
            {{ dateTr(d.date) }} {{ d.weekday_tr }} <span class="jp text-ink-soft text-sm font-normal">{{ d.weekday_jp }}</span>
            <span v-if="mounted" class="text-primary ms-1 text-sm font-semibold">· {{ whenTr(d.date) }}</span>
          </p>
          <p v-if="d.day_theme_tr" class="text-ink-soft text-sm">{{ d.day_theme_tr }}</p>
          <p v-if="d.note_tr" class="bg-muted rounded-control mt-2 px-3 py-2 text-[15px]">{{ d.note_tr }}</p>
          <div class="mt-2 grid gap-2">
            <BaseCard v-for="e in d.exams" :key="e.id" interactive as="button" class="min-w-0 text-start" @click="openExam(e.id)">
              <div class="flex items-start gap-3">
                <div class="min-w-0 flex-1">
                  <JpText :text="e.title_jp" as="p" class="font-bold leading-[2]" />
                  <p class="text-[15px]">{{ e.title_tr }}</p>
                  <p class="mt-1 flex flex-wrap gap-1.5">
                    <BaseBadge tone="primary">{{ SKILL_TR[e.skill] ?? e.skill }}</BaseBadge>
                    <BaseBadge v-if="statusBadge(e.data_status)" :tone="statusBadge(e.data_status)!.tone">{{
                      statusBadge(e.data_status)!.text
                    }}</BaseBadge>
                  </p>
                  <p class="text-ink-soft mt-1 line-clamp-3 text-sm">{{ e.format_tr }}</p>
                  <p v-if="mounted" class="mt-1 text-sm font-semibold">
                    <template v-if="e.id === 'biz_roleplay'"
                      >Prova: A {{ rp(e.id).roleplay_rehearsals.A }} · B {{ rp(e.id).roleplay_rehearsals.B }} · C
                      {{ rp(e.id).roleplay_rehearsals.C }}</template
                    >
                    <template v-else-if="e.id === 'speech_jikan'">{{ rp(e.id).speech_rehearsals }} prova</template>
                    <template v-else-if="e.id === 'sakubun_ikenbun'">{{ rp(e.id).sakubun_attempts }} deneme</template>
                  </p>
                </div>
                <CircularProgress
                  v-if="ready(e.id) !== null"
                  :value="ready(e.id)!"
                  label="Hazırlık yüzdesi"
                  size="md"
                  show-value
                  :tone="(ready(e.id) ?? 0) >= 80 ? 'positive' : 'primary'"
                  class="shrink-0"
                />
              </div>
            </BaseCard>
          </div>
        </li>
      </ol>

      <!-- Study plan -->
      <h2 class="mt-8 mb-3 flex items-center gap-2 text-lg font-bold"><ListChecks class="size-5" aria-hidden="true" /> Çalışma planı</h2>
      <div class="grid gap-3">
        <BaseCard
          v-for="pd in DATA.study_plan"
          :key="pd.date"
          :class="mounted && pd.date === today ? 'border-primary border-s-4' : mounted && pd.date < today ? 'opacity-70' : ''"
        >
          <p class="flex items-baseline gap-2 font-bold">
            <span>{{ dateTr(pd.date) }}</span>
            <span v-if="mounted && pd.date === today" class="text-primary text-sm">bugün</span>
            <span class="text-ink-soft ms-auto text-sm font-normal tabular-nums"
              >{{ pd.minutes }} dk · {{ planCount(pd.date) }}/{{ pd.focus.length }}</span
            >
          </p>
          <ul class="mt-2 grid gap-1">
            <li v-for="(f, i) in pd.focus" :key="i">
              <button
                type="button"
                role="checkbox"
                :aria-checked="planDone(pd.date, i)"
                class="focus-ring rounded-control flex min-h-11 w-full items-center gap-3 px-1 text-start text-[15px]"
                @click="togglePlan(pd.date, i)"
              >
                <span
                  class="grid size-6 shrink-0 place-items-center rounded-full border-2"
                  :class="planDone(pd.date, i) ? 'bg-positive border-positive text-white' : 'border-hair'"
                  aria-hidden="true"
                  ><Check v-if="planDone(pd.date, i)" class="size-4"
                /></span>
                <span :class="planDone(pd.date, i) ? 'text-ink-soft line-through' : ''"><JpText :text="f" /></span>
              </button>
            </li>
          </ul>
        </BaseCard>
      </div>
      <p class="text-ink-soft mt-6 text-center text-sm">
        <RouterLink to="/" class="underline">Ana sayfa</RouterLink> · Furigana ayarı üst menüde.
      </p>
    </template>

    <LeaveTestSheet :open="pendingLeave !== null" @leave="confirmLeave" @stay="pendingLeave = null" />
  </SiteLayout>
</template>
