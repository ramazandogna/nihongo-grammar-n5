<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { BaseButton, BaseCard } from 'rei-kit'
import { CalendarDays, Moon, ScrollText, Target, TriangleAlert } from 'lucide-vue-next'

import JlptExam from '@/components/JlptExam.vue'
import JpText from '@/components/JpText.vue'
import LearnedStamp from '@/components/LearnedStamp.vue'
import MasteryQuiz, { type Question } from '@/components/MasteryQuiz.vue'
import QuizHistory from '@/components/QuizHistory.vue'
import RevealText from '@/components/RevealText.vue'
import SiteLayout from '@/components/SiteLayout.vue'
import StudyTabs from '@/components/StudyTabs.vue'
import { usePage } from '@/lib/page'
import { accuracy, loadHistory } from '@/lib/quiz-store'
import { notation } from '@/lib/ruby'
import { toTop } from '@/lib/scroll'
import type { ExamSection } from '@/pages/past-n3/types'
import {
  EXAM_ID,
  examTopicScores,
  mastery,
  type Analysis,
  type Cheat,
  type Grammar,
  type MiniQ,
  type Plan,
  type PracticeQ,
  type Sheet,
  type Strategy,
} from './final'

/**
 * JLPT N3 final grammar revision: a five-day plan, compact grammar entries,
 * side-by-side comparison sheets, solving strategies, a one-page cheat sheet,
 * a 30-question diagnostic sat like the exam (answers only after submitting)
 * and targeted practice for the topics it shows are weak.
 *
 * Data files are loaded only if present, so a missing one hides its part.
 */
const files = import.meta.glob<{ default: unknown }>('./data/*.json', { eager: true })
const get = <T,>(name: string, fallback: T): T => (files[`./data/${name}.json`]?.default as T) ?? fallback

const grammar = get<Grammar[]>('grammar', [])
const sheets = get<Sheet[]>('sheets', [])
const plan = get<Plan>('plan', { days: [] })
const cheat = get<Cheat>('cheat', { rows: [] })
const strategy = get<Strategy[]>('strategy', [])
const analysis = get<Analysis | null>('analysis', null)
const diagnostic = get<ExamSection | null>('diagnostic', null)
const practice = get<PracticeQ[]>('practice', [])

usePage('/n3-final/')

type Tab = 'learn' | 'grammar' | 'game' | 'practice' | 'exam'
const tab = ref<Tab>('learn')
const tabs = [
  { value: 'learn' as const, label: 'Plan' },
  { value: 'grammar' as const, label: 'Gramer' },
  { value: 'game' as const, label: 'Karşılaştır' },
  { value: 'practice' as const, label: 'Strateji' },
  { value: 'exam' as const, label: 'Test' },
]
watch(tab, toTop)

/* ── Grammar list ── */
const prio = ref<0 | 1 | 2 | 3 | 'weak'>(0)
const shownGrammar = computed(() =>
  grammar.filter((g) => (prio.value === 0 ? true : prio.value === 'weak' ? g.weak : g.priority === prio.value)),
)
const byId = new Map(grammar.map((g) => [g.id, g]))
const openSheet = ref<string | null>(null)

/* ── Test: diagnostic, profile, targeted practice ── */
const testView = ref<'diag' | 'profile' | 'drill'>('diag')
const topics = computed(() => [...new Set(practice.map((p) => p.topic))])
const scores = ref(new Map<string, { right: number; total: number }>())
const drillAcc = ref(new Map<string, number | null>())
function refresh() {
  scores.value = diagnostic ? examTopicScores(diagnostic) : new Map()
  const m = new Map<string, number | null>()
  for (const t of topics.value) {
    const h = loadHistory(`n3final:p:${t}`)
    m.set(t, h.length ? accuracy(h[h.length - 1]!) : null)
  }
  drillAcc.value = m
}
onMounted(refresh)
watch([tab, testView], refresh)
/** Weakest first: diagnostic score, then practice score. */
const profile = computed(() =>
  topics.value
    .map((t) => {
      const s = scores.value.get(t)
      const diag = s ? Math.round((s.right / s.total) * 100) : null
      const drill = drillAcc.value.get(t) ?? null
      return { t, diag, drill, level: mastery(diag, drill) }
    })
    .sort((a, b) => (a.diag ?? 101) - (b.diag ?? 101) || (a.drill ?? 101) - (b.drill ?? 101)),
)
const LEVEL = {
  none: { label: 'Henüz ölçülmedi', cls: 'bg-muted text-ink-soft' },
  weak: { label: 'Zayıf — önce bu', cls: 'bg-negative/15 text-negative' },
  building: { label: 'Gelişiyor', cls: 'bg-warning/15 text-ink-warning' },
  mastered: { label: 'Oturdu', cls: 'bg-positive/15 text-ink-positive' },
} as const
const drillTopic = ref<string | null>(null)
const drillPool = computed(() =>
  drillTopic.value === null ? [] : practice.map((p, i) => (p.topic === drillTopic.value ? i : -1)).filter((i) => i >= 0),
)
const weakTopics = computed(() => profile.value.filter((p) => p.level === 'weak' || p.level === 'building').map((p) => p.t))
const mixPool = computed(() => practice.map((p, i) => (weakTopics.value.includes(p.topic) ? i : -1)).filter((i) => i >= 0))
function build(i: number): Question {
  const p = practice[i]!
  return { kind: p.topic, prompt: p.q, options: p.opts, answer: p.a, explain: p.why, stat: { label: p.q, path: [p.topic] } }
}
const miniQ = (m: MiniQ): Question => ({ prompt: m.q, options: m.opts, answer: m.a, explain: m.why })
</script>

<template>
  <SiteLayout>
    <section class="py-5 text-center">
      <p class="font-jp text-primary text-5xl leading-none" aria-hidden="true">文法</p>
      <p class="mt-3 font-bold">JLPT N3 · Son 5 Gün Gramer Tekrarı</p>
      <p class="text-ink-soft text-sm">
        {{ grammar.length }} kalıp · {{ sheets.length }} karşılaştırma · {{ diagnostic ? 30 : 0 }} soruluk tanı testi
      </p>
    </section>
    <StudyTabs v-model="tab" :tabs="tabs" class="mb-4" />

    <!-- Plan + cheat sheet -->
    <div v-if="tab === 'learn'" class="learn-open learn-kids grid grid-cols-[minmax(0,1fr)] gap-4">
      <BaseCard v-if="analysis?.weaknesses?.length">
        <p class="mb-2 font-bold">
          <TriangleAlert class="text-negative me-1 inline size-[1.1em] -translate-y-px" aria-hidden="true" />Kişisel zayıflık
          analizi
        </p>
        <ul class="grid gap-2 text-[15px]">
          <li v-for="w in analysis.weaknesses" :key="w.topic" class="border-negative border-s-4 ps-3">
            <JpText :text="w.topic" class="font-bold" />
            <p class="text-ink-soft text-sm"><span v-html="notation(w.evidence)" /></p>
            <p><span v-html="notation(w.advice)" /></p>
          </li>
        </ul>
      </BaseCard>
      <BaseCard v-for="d in plan.days" :key="d.day">
        <p class="font-bold">
          <CalendarDays class="text-primary me-1 inline size-[1.1em] -translate-y-px" aria-hidden="true" />{{ d.day }}. gün ·
          <span v-html="notation(d.title)" />
        </p>
        <ul class="mt-2 grid list-disc gap-1 ps-5 text-[15px]">
          <li v-for="s in d.study" :key="s"><JpText :text="s" /></li>
        </ul>
        <div class="mt-2 flex flex-wrap gap-1.5">
          <button
            v-for="gid in d.grammar"
            :key="gid"
            type="button"
            class="bg-muted rounded-control focus-ring px-2 py-0.5 text-sm"
            @click="(prio = 0), (tab = 'grammar')"
          >
            <JpText :text="byId.get(gid)?.title ?? gid" />
          </button>
          <button
            v-for="s in d.sheets"
            :key="s"
            type="button"
            class="bg-primary/10 text-primary rounded-control focus-ring px-2 py-0.5 text-sm font-bold"
            @click="(openSheet = s), (tab = 'game')"
          >
            Tablo {{ s }}
          </button>
        </div>
        <p class="mt-2 text-sm"><b>Soru:</b> {{ d.questions }} · <b>Ezberle:</b> <JpText :text="d.memorize.join(' · ')" /></p>
        <p class="text-ink-soft mt-1 text-sm">
          <Moon class="me-1 inline size-[1em] -translate-y-px" aria-hidden="true" /><JpText :text="d.beforeSleep.join(' · ')" />
        </p>
      </BaseCard>
      <p v-if="plan.note" class="text-ink-soft text-sm"><span v-html="notation(plan.note)" /></p>
      <BaseCard v-if="cheat.rows.length">
        <p class="mb-2 font-bold">
          <ScrollText class="text-primary me-1 inline size-[1.1em] -translate-y-px" aria-hidden="true" />Tek sayfa kopya kağıdı
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="text-ink-soft text-start">
                <th v-for="h in cheat.rows[0]" :key="h" class="py-1 pe-2 text-start">{{ h }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(r, i) in cheat.rows.slice(1)" :key="i" class="border-hair border-t align-top">
                <td v-for="(c, j) in r" :key="j" class="py-1.5 pe-2" :class="j === 0 ? 'font-bold whitespace-nowrap' : ''">
                  <JpText :text="c" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </BaseCard>
      <LearnedStamp section-id="plan" />
    </div>

    <!-- Grammar entries -->
    <div v-else-if="tab === 'grammar'" class="learn-open learn-kids grid grid-cols-[minmax(0,1fr)] gap-3">
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="o in [
            { v: 0, l: 'Hepsi' },
            { v: 'weak', l: 'Zayıf noktalarım' },
            { v: 1, l: 'Öncelik 1' },
            { v: 2, l: 'Öncelik 2' },
            { v: 3, l: 'Öncelik 3' },
          ] as const"
          :key="String(o.v)"
          type="button"
          class="rounded-control focus-ring min-h-9 px-3 text-sm font-semibold"
          :class="prio === o.v ? 'bg-primary text-on-primary' : 'bg-muted'"
          @click="prio = o.v"
        >
          {{ o.l }}
        </button>
      </div>
      <details v-for="g in shownGrammar" :key="g.id" class="surface rounded-card group p-3">
        <summary class="flex cursor-pointer items-center gap-2">
          <JpText :text="g.title" class="text-xl font-bold" />
          <span v-if="g.weak" class="bg-negative/15 text-negative rounded-full px-2 text-xs font-bold">zayıf</span>
          <span class="text-ink-soft ms-auto text-xs">Ö{{ g.priority }} · {{ g.importance }}</span>
        </summary>
        <div class="mt-3 grid gap-2.5 text-[15px]">
          <p><b>Anlam:</b> <span v-html="notation(g.meaning)" /></p>
          <ul class="bg-muted rounded-control grid gap-0.5 px-3 py-2">
            <li v-for="f in g.formation" :key="f"><JpText :text="f" /></li>
          </ul>
          <p><span v-html="notation(g.logic)" /></p>
          <div v-for="(e, i) in g.examples" :key="i" class="border-primary border-s-4 ps-3">
            <JpText :text="e[0]" as="p" class="text-lg leading-[2.1]" />
            <p class="text-ink-soft text-sm"><RevealText :text="e[1]" /></p>
          </div>
          <div v-if="g.compare?.rows?.length" class="overflow-x-auto">
            <table class="w-full text-sm">
              <tr v-for="(r, i) in g.compare.rows" :key="i" :class="i ? 'border-hair border-t' : 'text-ink-soft'">
                <td v-for="(c, j) in r" :key="j" class="py-1 pe-2 align-top" :class="i && !j ? 'font-bold' : ''">
                  <JpText :text="c" />
                </td>
              </tr>
            </table>
          </div>
          <div class="bg-muted rounded-control grid gap-1 px-3 py-2">
            <p class="text-ink-soft text-xs font-bold">JLPT'de böyle çıkar</p>
            <JpText :text="g.exam.q" as="p" class="text-lg leading-[2.1]" />
            <ol class="grid grid-cols-2 gap-1 text-[15px]">
              <li v-for="(o, i) in g.exam.opts" :key="i">{{ i + 1 }}. <JpText :text="o" /></li>
            </ol>
            <p class="text-sm">→ <RevealText :text="`${g.exam.a + 1}. ${g.exam.opts[g.exam.a]} — ${g.exam.why}`" /></p>
          </div>
          <p><b>Sınav ne bekliyor:</b> <span v-html="notation(g.expects)" /></p>
          <p><b>Nasıl çözülür:</b> <span v-html="notation(g.solve)" /></p>
          <p class="border-negative border-s-4 ps-3"><b>Sık hata:</b> <JpText :text="g.mistake" /></p>
          <p class="border-positive border-s-4 ps-3"><b>Akılda tut:</b> <JpText :text="g.memory" /></p>
        </div>
      </details>
      <LearnedStamp section-id="grammar" />
    </div>

    <!-- Comparison sheets -->
    <div v-else-if="tab === 'game'" class="learn-open learn-kids grid grid-cols-[minmax(0,1fr)] gap-3">
      <details
        v-for="s in sheets"
        :key="s.id"
        class="surface rounded-card p-3"
        :open="openSheet === s.id"
        @toggle="(e: Event) => (e.target as HTMLDetailsElement).open && (openSheet = s.id)"
      >
        <summary class="cursor-pointer">
          <span class="bg-primary text-on-primary rounded-control me-2 px-2 font-bold">{{ s.id }}</span>
          <JpText :text="s.title" class="text-lg font-bold" />
        </summary>
        <div class="mt-3 grid gap-2.5 text-[15px]">
          <p><span v-html="notation(s.meaning)" /></p>
          <ul class="bg-muted rounded-control grid gap-0.5 px-3 py-2">
            <li v-for="a in s.attach" :key="a"><JpText :text="a" /></li>
          </ul>
          <div v-for="(e, i) in s.examples" :key="i" class="border-primary border-s-4 ps-3">
            <JpText :text="e[0]" as="p" class="text-lg leading-[2.1]" />
            <p class="text-ink-soft text-sm"><RevealText :text="e[1]" /></p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <tr v-for="(r, i) in s.table" :key="i" :class="i ? 'border-hair border-t' : 'text-ink-soft'">
                <td v-for="(c, j) in r" :key="j" class="py-1 pe-2 align-top" :class="i && !j ? 'font-bold' : ''">
                  <JpText :text="c" />
                </td>
              </tr>
            </table>
          </div>
          <ul class="grid gap-1">
            <li v-for="t in s.traps" :key="t" class="border-negative border-s-4 ps-3"><JpText :text="t" /></li>
          </ul>
          <MasteryQuiz :pool="[0]" :build="() => miniQ(s.mini)" />
        </div>
      </details>
      <LearnedStamp section-id="compare" />
    </div>

    <!-- Strategies -->
    <div v-else-if="tab === 'practice'" class="learn-open learn-kids grid grid-cols-[minmax(0,1fr)] gap-3">
      <BaseCard v-for="s in strategy" :key="s.id">
        <JpText :text="s.title" as="p" class="text-lg font-bold" />
        <dl class="mt-2 grid gap-1.5 text-[15px]">
          <div><dt class="inline font-bold">Ne soruyor: </dt><dd class="inline"><JpText :text="s.asks" /></dd></div>
          <div><dt class="inline font-bold">Neyi bulmalısın: </dt><dd class="inline"><JpText :text="s.identify" /></dd></div>
          <div><dt class="inline font-bold">İpucu: </dt><dd class="inline"><JpText :text="s.clue" /></dd></div>
          <div><dt class="inline font-bold">Eleme: </dt><dd class="inline"><JpText :text="s.eliminate" /></dd></div>
          <div class="border-negative border-s-4 ps-3"><dt class="inline font-bold">Tuzak: </dt><dd class="inline"><JpText :text="s.trap" /></dd></div>
          <div class="border-positive border-s-4 ps-3"><dt class="inline font-bold">En hızlı yol: </dt><dd class="inline"><JpText :text="s.fastest" /></dd></div>
        </dl>
        <div class="bg-muted rounded-control mt-3 grid gap-1 px-3 py-2">
          <JpText :text="s.example.q" as="p" class="text-lg leading-[2.1]" />
          <ol class="grid grid-cols-2 gap-1 text-[15px]">
            <li v-for="(o, i) in s.example.opts" :key="i">{{ i + 1 }}. <JpText :text="o" /></li>
          </ol>
          <p class="text-sm">→ <RevealText :text="`${s.example.a + 1}. ${s.example.opts[s.example.a]} — ${s.example.why}`" /></p>
        </div>
      </BaseCard>
      <LearnedStamp section-id="strategy" />
    </div>

    <!-- Test: diagnostic, profile, targeted practice -->
    <div v-else class="grid grid-cols-[minmax(0,1fr)] gap-3">
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="o in [
            { v: 'diag', l: 'Tanı testi (30)' },
            { v: 'profile', l: 'Zayıflık profili' },
            { v: 'drill', l: 'Hedefli alıştırma' },
          ] as const"
          :key="o.v"
          type="button"
          class="rounded-control focus-ring min-h-10 px-3 text-sm font-semibold"
          :class="testView === o.v ? 'bg-primary text-on-primary' : 'bg-muted'"
          @click="(testView = o.v), (drillTopic = null)"
        >
          {{ o.l }}
        </button>
      </div>
      <template v-if="testView === 'diag'">
        <JlptExam v-if="diagnostic" :exam-id="EXAM_ID" :section="diagnostic" :minutes="45" :history-key="`n3final:diag:${diagnostic.id}`"
          source="Özgün sorular: JLPT N3 tarzında bu uygulama için yazıldı, çıkmış sınav değil. Puan bir tahmindir."
        />
        <p v-else class="text-ink-soft">Tanı testi henüz hazır değil.</p>
      </template>
      <template v-else-if="testView === 'profile'">
        <p class="text-ink-soft text-sm">
          Bir konu ancak tanı testinde tam ve hedefli alıştırmada %85 üstü olunca “oturdu” sayılır — tek doğru cevap
          yetmez.
        </p>
        <BaseCard v-for="p in profile" :key="p.t" padding="sm">
          <div class="flex flex-wrap items-center gap-2">
            <JpText :text="p.t" class="font-bold" />
            <span class="ms-auto rounded-full px-2 py-0.5 text-xs font-bold" :class="LEVEL[p.level].cls">{{
              LEVEL[p.level].label
            }}</span>
          </div>
          <p class="text-ink-soft mt-1 text-sm">
            Tanı: {{ p.diag === null ? '—' : `%${p.diag}` }} · Alıştırma: {{ p.drill === null ? '—' : `%${p.drill}` }}
          </p>
          <BaseButton size="sm" variant="secondary" class="mt-2" @click="(testView = 'drill'), (drillTopic = p.t)"
            ><Target class="size-4" aria-hidden="true" /> Bu konuyu çalış</BaseButton
          >
        </BaseCard>
      </template>
      <template v-else>
        <template v-if="drillTopic === null">
          <BaseButton v-if="mixPool.length" block @click="drillTopic = '__weak'"
            >Zayıf konularımdan karışık ({{ mixPool.length }} soru)</BaseButton
          >
          <BaseCard v-for="t in topics" :key="t" padding="sm" interactive as="button" class="text-start" @click="drillTopic = t">
            <div class="flex items-center gap-2">
              <JpText :text="t" class="font-bold" />
              <span class="text-ink-soft ms-auto text-sm"
                >{{ practice.filter((p) => p.topic === t).length }} soru<template v-if="drillAcc.get(t) != null">
                  · son %{{ drillAcc.get(t) }}</template
                ></span
              >
            </div>
          </BaseCard>
        </template>
        <template v-else>
          <BaseButton variant="ghost" size="sm" @click="drillTopic = null">← Konular</BaseButton>
          <MasteryQuiz
            :key="drillTopic"
            :pool="drillTopic === '__weak' ? mixPool : drillPool"
            :build="build"
            :storage-key="`n3final:p:${drillTopic === '__weak' ? 'zayif' : drillTopic}`"
            :label="(i: number) => practice[i]!.q"
          />
          <QuizHistory v-if="drillTopic !== '__weak'" :storage-key="`n3final:p:${drillTopic}`" />
        </template>
      </template>
    </div>
  </SiteLayout>
</template>
