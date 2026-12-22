<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { BaseCard } from 'rei-kit'

import { usePageContext } from '@/lib/page'
import { learnedKey } from '@/lib/learned'
import { loadHistory } from '@/lib/quiz-store'
import { notation } from '@/lib/ruby'
import { toTop } from '@/lib/scroll'
import StudyHeader from '../StudyHeader.vue'
import TextbookLesson from './TextbookLesson.vue'
import type { Lesson } from './types'
import AppIcon from '@/components/AppIcon.vue'

/**
 * A course's list of lessons; picking one opens it with the shared template.
 *
 * With `units`, lessons are grouped by the number before the dash in their id
 * (1-3 → 1課): the page first shows the units, a unit its lessons. Where the
 * reader is lives in the URL (?unit=2&lesson=2-3), so the phone's back button
 * steps lesson → unit → units instead of leaving the page.
 */
const {
  lessons,
  hero,
  units = false,
} = defineProps<{ lessons: Lesson[]; hero: string; lead: string; units?: boolean }>()

/* Ungrouped: the open lesson is local state, as before. */
const open = ref<number | null>(null)
watch(open, toTop)

/* Grouped: unit and lesson in the query. */
const route = useRoute()
const router = useRouter()
const qs = (k: string) => (typeof route.query[k] === 'string' ? (route.query[k] as string) : null)
function go(q: Partial<Record<'unit' | 'lesson', string>>) {
  const query = Object.fromEntries(Object.entries(q).filter(([, v]) => v))
  // Going up to the level we came from: step back so history doesn't pile up.
  const target = router.resolve({ query }).fullPath
  if (window.history.state?.back === target) router.back()
  else void router.push({ query })
}
const unitOf = (l: Lesson) => l.id.split('-')[0]!
const unitList = computed(() => {
  const m = new Map<string, Lesson[]>()
  for (const l of lessons) m.set(unitOf(l), [...(m.get(unitOf(l)) ?? []), l])
  return [...m].map(([id, ls]) => ({ id, lessons: ls, grammar: ls.reduce((s, l) => s + l.grammar.length, 0) }))
})
const unit = computed(() => {
  if (!units) return null
  const id = qs('unit') ?? (lessonFromQuery.value ? unitOf(lessonFromQuery.value) : null)
  return unitList.value.find((u) => u.id === id) ?? null
})
const lessonFromQuery = computed(() => (units ? (lessons.find((l) => l.id === qs('lesson')) ?? null) : null))

const lesson = computed(() => (units ? lessonFromQuery.value : open.value === null ? null : lessons[open.value]!))
watch(() => [qs('unit'), qs('lesson')], toTop)

function pick(l: Lesson, i: number) {
  if (units) go({ unit: unitOf(l), lesson: l.id })
  else open.value = i
}
function back() {
  if (units) {
    seen.value++
    go({ unit: unit.value?.id })
  } else open.value = null
}

/*
 * Progress, read from storage only in the browser (the page is prerendered):
 * a lesson counts once its "learned" stamp is on or its test was finished.
 */
const { page } = usePageContext()
const mounted = ref(false)
onMounted(() => (mounted.value = true))
/** Bumped on the way back to a list, so stamps and scores are read again. */
const seen = ref(0)
function stamped(id: string) {
  try {
    return localStorage.getItem(learnedKey(page.path, id)) === '1'
  } catch {
    return false
  }
}
const done = computed(() => {
  void seen.value
  const out = new Set<string>()
  if (!mounted.value || !units) return out
  for (const l of lessons) if (stamped(l.id) || loadHistory(`${page.path}${l.id}:quiz`).length) out.add(l.id)
  return out
})
const doneIn = (ls: Lesson[]) => ls.filter((l) => done.value.has(l.id)).length
</script>

<template>
  <TextbookLesson v-if="lesson" :key="lesson.id" :lesson="lesson" @back="back" />

  <!-- Units (grouped courses) -->
  <template v-else-if="units && !unit">
    <section class="py-6 text-center">
      <p class="font-jp text-primary text-5xl leading-none" aria-hidden="true">{{ hero }}</p>
      <p class="text-ink-soft mt-3">{{ lead }}</p>
    </section>
    <div class="grid grid-cols-2 gap-3">
      <BaseCard
        v-for="u in unitList"
        :key="u.id"
        interactive
        as="button"
        class="text-center"
        @click="go({ unit: u.id })"
      >
        <p class="font-jp text-3xl font-bold">{{ u.id }}課</p>
        <p class="text-ink-soft mt-1 text-sm">{{ u.lessons.length }} ders · {{ u.grammar }} gramer</p>
        <div
          class="bg-muted mt-3 h-1.5 overflow-hidden rounded-full"
          role="progressbar"
          :aria-valuenow="doneIn(u.lessons)"
          aria-valuemin="0"
          :aria-valuemax="u.lessons.length"
          :aria-label="`${u.id}課 ilerleme`"
        >
          <div
            class="bg-primary h-full rounded-full transition-[width]"
            :style="{ width: `${(doneIn(u.lessons) / u.lessons.length) * 100}%` }"
          />
        </div>
        <p class="text-primary mt-1.5 text-sm font-semibold">{{ doneIn(u.lessons) }}/{{ u.lessons.length }} bitti</p>
      </BaseCard>
    </div>
    <p class="text-ink-soft mt-4 text-center text-sm">
      Bir ders, “öğrendim” mührü basılınca ya da testi bitince “bitti” sayılır.
    </p>
  </template>

  <!-- Lessons: a unit's (grouped) or all of them -->
  <template v-else>
    <StudyHeader
      v-if="unit"
      :title="`${unit.id}課`"
      :sub="`${unit.lessons.length} ders · ${unit.grammar} gramer · bir ders seç`"
      @back="go({})"
    />
    <section v-else class="py-6 text-center">
      <p class="font-jp text-primary text-5xl leading-none" aria-hidden="true">{{ hero }}</p>
      <p class="text-ink-soft mt-3">{{ lead }}</p>
    </section>
    <div class="grid gap-3">
      <BaseCard
        v-for="(l, i) in unit ? unit.lessons : lessons"
        :key="l.id"
        interactive
        as="button"
        class="text-start"
        @click="pick(l, i)"
      >
        <div class="flex items-start gap-2">
          <p class="jp min-w-0 flex-1 text-lg font-bold" v-html="notation(l.title)" />
          <span
            v-if="done.has(l.id)"
            class="bg-primary text-on-primary mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full"
            aria-label="Bitti"
            title="Bitti"
            ><AppIcon name="check" class="size-4" aria-hidden="true"
          /></span>
        </div>
        <p class="text-ink-soft text-sm">{{ l.sub }}</p>
        <p class="text-primary mt-2 text-sm font-semibold">
          <template v-if="l.readings.length || !unit">Okuma {{ l.readings.length }} · </template>Gramer
          {{ l.grammar.length }} · {{ l.words.length }} kelime · Test {{ l.quiz.length }} →
        </p>
      </BaseCard>
    </div>
  </template>
</template>
