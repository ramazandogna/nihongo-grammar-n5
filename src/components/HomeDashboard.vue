<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { CalendarCheck, ChevronDown, Flame, Play, Trophy } from 'lucide-vue-next'

import ActivityStreak from '@/components/ActivityStreak.vue'
import { BADGE_ICON, examShort, summarize, type Summary } from '@/lib/dashboard'
import { setCount, type Extra } from '@/lib/study-log'
import { usePageContext } from '@/lib/page'
import { notation } from '@/lib/ruby'

/**
 * The top of the home page: the study calendar (with the Monoxer, reading and
 * listening counters), what was done today, continue where you stopped, how
 * the study is going and what to review. The summary is also handed to the
 * page (`summary` event) so its block tiles can show their progress rings.
 *
 * Browser-only data, read after mount; the prerendered page shows nothing of
 * it, so it never disagrees with the hydrated one.
 */
const emit = defineEmits<{ summary: [sum: Summary] }>()
const { lang, pick } = usePageContext()
const S = {
  resume: ['Kaldığın yerden devam et', 'Continue where you left off'],
  exact: ['Aynı sorudan açılır', 'Opens on the same question'],
  page: ['Sayfası açılır; testi seçince aynı sorudan devam eder', 'Opens its page; pick the test to resume'],
  streak: ['gün üst üste', 'days in a row'],
  accuracy: ['Doğruluk', 'Accuracy'],
  accuracyAll: ['doğru oranı', 'accuracy'],
  finished: ['bitirilen test', 'tests finished'],
  weak: ['Tekrar etmen gerekenler', 'Worth reviewing'],
  weakHint: [
    'En çok yanlış yaptıkların; testin son çözümünde doğru yaptığın listeden düşer. Dokununca testinin sayfası açılır.',
    'Your most missed items; one drops off once its test’s latest run got it right. Tap to open its test.',
  ],
  today: ['Bugün', 'Today'],
  points: ['Puan', 'Points'],
  did: ['Neler yaptım', 'What I did'],
  nothing: ['Henüz yok', 'Nothing yet'],
  todayNone: [
    'Bir test bitir, bir bölümü öğrendim diye işaretle ya da takvimin altından Monoxer, okuma, dinleme ekle.',
    'Finish a test, mark a section learned, or add Monoxer, reading or listening under the calendar.',
  ],
  tests: ['test', 'tests'],
  runs: ['yarım test', 'unfinished'],
  examSessions: ['sınav çalışması', 'exam sessions'],
  learned: ['bölüm öğrenildi', 'sections learned'],
  minutes: ['dk', 'min'],
  badge: {
    star: ['3 ekstradan 2’si', '2 of the 3 extras'],
    shine: ['3 ekstranın hepsi', 'All 3 extras'],
    crown: ['Kusursuz gün', 'Perfect day'],
  },
} as const
const EXTRA_NAME: Record<Extra, readonly [string, string]> = {
  monoxer: ['Monoxer', 'Monoxer'],
  reading: ['Okuma', 'Reading'],
  listening: ['Dinleme', 'Listening'],
}
const sum = ref<Summary | null>(null)
const picked = ref('')
function refresh() {
  try {
    sum.value = summarize(localStorage)
  } catch {
    sum.value = summarize(null)
  }
  if (!picked.value) picked.value = sum.value.today.key
  emit('summary', sum.value)
}
// Read again after a cloud sync brought in progress from another device.
onMounted(() => {
  refresh()
  window.addEventListener('nihongo-synced', refresh)
})
onBeforeUnmount(() => window.removeEventListener('nihongo-synced', refresh))
function count(key: string, kind: Extra, n: number) {
  setCount(kind, n, key)
  refresh()
}
const num = (v: number) =>
  Number.isInteger(v) ? String(v) : v.toFixed(1).replace('.', lang.value === 'tr' ? ',' : '.')
const hasStats = computed(() => !!sum.value && (sum.value.finished > 0 || !!sum.value.resume))
const pageTitle = (p: { title: string; en: { title: string } }) => (lang.value === 'en' ? p.en.title : p.title)

/** Today's chips, in the order things are usually done. */
const chips = computed(() => {
  const t = sum.value?.today
  if (!t) return []
  const out: { key: string; text: string; jp?: boolean }[] = []
  if (t.tests) out.push({ key: 'tests', text: `${t.tests} ${pick(S.tests)}` })
  if (t.runs) out.push({ key: 'runs', text: `${t.runs} ${pick(S.runs)}` })
  if (t.examSessions) out.push({ key: 'exams', text: `${t.examSessions} ${pick(S.examSessions)}` })
  for (const e of t.exams) out.push({ key: `exam-${e}`, text: examShort(e), jp: true })
  if (t.learned) out.push({ key: 'learned', text: `${t.learned} ${pick(S.learned)}` })
  for (const x of ['monoxer', 'reading', 'listening'] as const)
    if (t.extras[x]) out.push({ key: x, text: `${pick(EXTRA_NAME[x])} ×${t.extras[x]}` })
  if (t.minutes) out.push({ key: 'min', text: `${t.minutes} ${pick(S.minutes)}` })
  return out
})
const tint = computed(() => {
  const lv = sum.value?.today.level ?? 0
  return lv ? `gh-${lv} gh-ink-${lv}` : 'surface'
})
</script>

<template>
  <div class="grid grid-cols-[minmax(0,1fr)] gap-3">
    <ActivityStreak
      v-if="sum && picked"
      :days="sum.days"
      :streak="sum.streakDays"
      :picked="picked"
      :tr="lang === 'tr'"
      @pick="(k: string) => (picked = k)"
      @count="count"
    />

    <!-- Today at a glance, tinted with today's calendar green. -->
    <section v-if="sum" class="rounded-card grid gap-3 p-4" :class="tint" aria-labelledby="today-title">
      <h2 id="today-title" class="flex items-center gap-2 font-bold">
        <CalendarCheck class="size-5" :class="{ 'text-primary': !sum.today.level }" aria-hidden="true" />
        <span class="flex-1">{{ pick(S.today) }}</span>
        <span
          v-if="sum.today.badge"
          class="tint-chip flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold"
        >
          <span class="badge-chip text-base" :class="`badge-glow-${sum.today.badge}`" aria-hidden="true">{{
            BADGE_ICON[sum.today.badge]
          }}</span>
          {{ pick(S.badge[sum.today.badge]) }}
        </span>
      </h2>
      <div class="grid grid-cols-[4.25rem_minmax(0,1fr)_4.25rem] gap-2">
        <div class="text-center">
          <p class="text-xs font-semibold" :class="sum.today.level ? 'tint-soft' : 'text-ink-soft'">
            {{ pick(S.points) }}
          </p>
          <p class="text-3xl leading-tight font-bold tabular-nums">{{ num(sum.today.points) }}</p>
        </div>
        <div class="min-w-0">
          <p class="text-xs font-semibold" :class="sum.today.level ? 'tint-soft' : 'text-ink-soft'">
            {{ pick(S.did) }}
          </p>
          <ul v-if="chips.length" class="mt-1 flex flex-wrap gap-1 text-xs">
            <li
              v-for="c in chips"
              :key="c.key"
              class="rounded-full px-2 py-0.5 font-semibold"
              :class="[sum.today.level ? 'tint-chip' : 'bg-muted', { 'font-jp': c.jp }]"
            >
              {{ c.text }}
            </li>
          </ul>
          <p v-else class="mt-1 text-sm" :class="sum.today.level ? 'tint-soft' : 'text-ink-soft'">
            {{ pick(S.nothing) }}
          </p>
        </div>
        <div class="text-center">
          <p class="text-xs font-semibold" :class="sum.today.level ? 'tint-soft' : 'text-ink-soft'">
            {{ pick(S.accuracy) }}
          </p>
          <p class="text-2xl leading-tight font-bold tabular-nums">
            {{ sum.today.accuracy ?? '—' }}<span v-if="sum.today.accuracy !== null" class="text-base">%</span>
          </p>
        </div>
      </div>
      <p v-if="!sum.today.points" class="text-ink-soft text-sm">{{ pick(S.todayNone) }}</p>
    </section>

    <!-- Continue -->
    <RouterLink
      v-if="sum?.resume"
      :to="sum.resume.place.to"
      class="surface rounded-card focus-ring press lift border-primary rise-in flex items-center gap-4 border-s-4 p-4"
    >
      <span class="relative grid size-14 shrink-0 place-items-center">
        <svg viewBox="0 0 36 36" class="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="15" fill="none" stroke="var(--color-hair)" stroke-width="4" />
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="var(--color-primary)"
            stroke-width="4"
            stroke-linecap="round"
            :stroke-dasharray="`${(sum.resume.percent / 100) * 94.2} 94.2`"
          />
        </svg>
        <span class="text-sm font-bold">{{ sum.resume.percent }}%</span>
      </span>
      <span class="min-w-0 flex-1">
        <span class="text-ink-soft block text-xs font-semibold">{{ pick(S.resume) }}</span>
        <span class="block truncate font-bold">{{ pageTitle(sum.resume.place.page) }}</span>
        <span class="text-ink-soft block text-xs">{{ pick(sum.resume.place.exact ? S.exact : S.page) }}</span>
      </span>
      <Play class="text-primary size-6 shrink-0" aria-hidden="true" />
    </RouterLink>

    <!-- Stats -->
    <dl v-if="hasStats && sum" class="grid grid-cols-3 gap-2 text-center">
      <div class="surface rounded-card px-1 py-3">
        <dd class="flex items-center justify-center gap-1 text-2xl font-bold">
          <Flame class="text-warning size-5" aria-hidden="true" />{{ sum.streakDays }}
        </dd>
        <dt class="text-ink-soft text-xs">{{ pick(S.streak) }}</dt>
      </div>
      <div class="surface rounded-card px-1 py-3">
        <dd class="text-2xl font-bold">{{ sum.accuracy ?? '–' }}<span v-if="sum.accuracy !== null">%</span></dd>
        <dt class="text-ink-soft text-xs">{{ pick(S.accuracyAll) }}</dt>
      </div>
      <div class="surface rounded-card px-1 py-3">
        <dd class="flex items-center justify-center gap-1 text-2xl font-bold">
          <Trophy class="text-positive size-5" aria-hidden="true" />{{ sum.finished }}
        </dd>
        <dt class="text-ink-soft text-xs">{{ pick(S.finished) }}</dt>
      </div>
    </dl>

    <!-- Weak items: folded by default; an item leaves once it is solved again. -->
    <details v-if="sum?.weak.length" class="weak surface rounded-card group">
      <summary class="focus-ring rounded-card flex min-h-12 cursor-pointer items-center gap-2 p-4 font-bold">
        <span class="flex-1">{{ pick(S.weak) }}</span>
        <span class="bg-negative/15 text-negative rounded-full px-2 py-0.5 text-xs tabular-nums">{{
          sum.weak.length
        }}</span>
        <ChevronDown class="weak-chev text-ink-soft size-5 shrink-0" aria-hidden="true" />
      </summary>
      <div class="grid gap-2 px-4 pb-4">
        <p class="text-ink-soft text-sm">{{ pick(S.weakHint) }}</p>
        <ul class="flex flex-wrap gap-2">
          <li v-for="w in sum.weak" :key="w.label + w.n">
            <RouterLink
              v-if="w.place"
              :to="w.place.to"
              class="bg-muted focus-ring rounded-control jp inline-flex min-h-11 items-center gap-2 px-3"
            >
              <span v-html="notation(w.label)" /><span class="text-negative text-sm font-semibold">{{ w.n }}×</span>
            </RouterLink>
            <span v-else class="bg-muted rounded-control jp inline-flex min-h-11 items-center gap-2 px-3">
              <span v-html="notation(w.label)" /><span class="text-negative text-sm font-semibold">{{ w.n }}×</span>
            </span>
          </li>
        </ul>
      </div>
    </details>
  </div>
</template>

<style scoped>
.weak summary {
  list-style: none;
}
.weak summary::-webkit-details-marker {
  display: none;
}
.weak[open] .weak-chev {
  rotate: 180deg;
}
@media (prefers-reduced-motion: no-preference) {
  .weak-chev {
    transition: rotate 0.2s ease;
  }
}
</style>
