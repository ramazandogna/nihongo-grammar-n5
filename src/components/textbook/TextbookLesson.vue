<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { BaseButton, BaseCard } from 'rei-kit'

import { usePageContext } from '@/lib/page'
import { jlptQuestion, KIND_LABEL, type Vocab } from '@/lib/jlpt'
import { similarKanji } from '@/lib/kanji-similar'
import { plain } from '@/lib/ruby'
import { toTop } from '@/lib/scroll'
import { shuffle } from '@/lib/shuffle'
import JpText from '../JpText.vue'
import LearnedStamp from '../LearnedStamp.vue'
import MasteryQuiz, { type Question } from '../MasteryQuiz.vue'
import PagerNav from '../PagerNav.vue'
import RevealText from '../RevealText.vue'
import RevealAll from '../RevealAll.vue'
import StudyHeader from '../StudyHeader.vue'
import type { Lesson } from './types'
import AppIcon from '@/components/AppIcon.vue'

/**
 * One textbook unit, the same way for every course: read the text, learn the
 * grammar, drill the words, do the exercises, take the test. Meanings sit
 * behind the shared blur everywhere, and the long tabs go one item per page.
 */
const { lesson } = defineProps<{ lesson: Lesson }>()
const emit = defineEmits<{ back: [] }>()
const { page: sitePage } = usePageContext()

type Tab = 'read' | 'grammar' | 'words' | 'practice' | 'test'
const tab = ref<Tab>('read')
const tabs = [
  { value: 'read' as const, label: 'Okuma' },
  { value: 'grammar' as const, label: 'Gramer' },
  { value: 'words' as const, label: 'Kelime' },
  { value: 'practice' as const, label: 'Alıştırma' },
  { value: 'test' as const, label: 'Test' },
]
const page = ref(0)
const wordGame = ref(false)
watch(tab, () => {
  page.value = 0
  wordGame.value = false
  toTop()
})
watch(page, toTop)

/** Grammar and the phrase boxes share the pager: points first, then boxes. */
const grammarPages = computed(() => lesson.grammar.length + (lesson.boxes?.length ?? 0))

const wordPool = computed(() => lesson.words.map((_, i) => i))
/** A notation word as the exam sees it: the kanji, and the reading spelled out. */
const asVocab = ([w, m]: [string, string]): Vocab => ({
  word: w.replace(/\{([^|}]+)\|[^}]+\}/g, '$1'),
  reading: w.replace(/\{[^|}]+\|([^}]+)\}/g, '$1'),
  meaning: m,
})
const lessonVocab = computed(() => lesson.words.map(asVocab))
/** JLPT-style: reading and spelling traps where the word has kanji, else the meaning or the word for a meaning. */
function buildWord(i: number): Question {
  const v = lessonVocab.value[i]!
  if (Math.random() < 0.25) {
    const others = shuffle(wordPool.value.filter((j) => j !== i)).slice(0, 3)
    return {
      kind: 'Hangi kelime?',
      prompt: v.meaning,
      size: 'text',
      options: [lesson.words[i]![0], ...others.map((j) => lesson.words[j]![0])],
      answer: 0,
    }
  }
  const q = jlptQuestion(v, lessonVocab.value, (c) => similarKanji(c))
  return q.kind === KIND_LABEL.imi ? { ...q, prompt: lesson.words[i]![0] } : q
}
const quizPool = computed(() => lesson.quiz.map((_, i) => i))
function buildQuiz(i: number): Question {
  const q = lesson.quiz[i]!
  return { kind: `Soru ${i + 1}`, prompt: q.q, options: q.opts, answer: q.a, explain: q.why }
}
const longWords = computed(() => lesson.words.some(([w]) => plain(w).length > 7))
</script>

<template>
  <StudyHeader v-model="tab" :title="lesson.title" :sub="lesson.sub" :tabs="tabs" @back="emit('back')" />

  <!-- Reading: one text per page -->
  <div v-if="tab === 'read'" :key="tab" class="learn-open">
    <BaseCard v-if="lesson.goals && page === 0" class="learn-card mb-4">
      <p class="mb-1 text-sm font-semibold">
        <AppIcon name="target" class="me-1 inline size-[1.1em] shrink-0 -translate-y-px align-middle" aria-hidden="true" />Bu dersin
        hedefi
      </p>
      <ul class="grid list-disc gap-1 ps-5 text-[15px]">
        <li v-for="(g, i) in lesson.goals" :key="i">{{ g }}</li>
      </ul>
    </BaseCard>
    <BaseCard
      v-for="(r, i) in lesson.readings"
      v-show="page === i"
      :key="i"
      class="learn-card"
      :style="{ '--stagger': lesson.goals && page === 0 ? 1 : 0 }"
    >
      <JpText :text="r.title" as="h2" class="text-2xl font-bold" />
      <p v-if="r.intro" class="text-ink-soft mt-1 text-[15px]">{{ r.intro }}</p>
      <RevealAll class="mt-3">
        <div class="grid gap-3">
          <div v-for="(l, j) in r.lines" :key="j" class="flex gap-3">
            <span v-if="l.who" class="jp text-primary w-10 shrink-0 pt-2 text-lg font-bold">{{ l.who }}</span>
            <div class="min-w-0">
              <JpText :text="l.jp" as="p" class="text-[1.3rem] leading-[2.2]" />
              <p class="text-ink-soft text-[15px]"><RevealText :text="l.tr" /></p>
            </div>
          </div>
        </div>
      </RevealAll>
      <div v-if="r.questions?.length" class="border-hair mt-5 border-t pt-4">
        <p class="mb-2 font-bold">
          <AppIcon name="question"
            class="me-1 inline size-[1.1em] shrink-0 -translate-y-px align-middle"
            aria-hidden="true"
          />Sorular
        </p>
        <div v-for="(q, j) in r.questions" :key="j" class="bg-muted rounded-control mb-2 px-3 py-2">
          <JpText :text="q.q" as="p" class="text-lg leading-[2.1]" />
          <p class="text-[15px]">→ <RevealText :text="q.a" /></p>
        </div>
      </div>
    </BaseCard>
    <!-- A lesson without grammar ends its learning on the last text -->
    <LearnedStamp v-if="!grammarPages && page === lesson.readings.length - 1" :section-id="lesson.id" />
    <PagerNav v-if="lesson.readings.length > 1" v-model="page" :count="lesson.readings.length" />
  </div>

  <!-- Grammar: one point (or phrase box) per page -->
  <div v-else-if="tab === 'grammar'" :key="tab" class="learn-open">
    <BaseCard v-for="(g, i) in lesson.grammar" v-show="page === i" :key="i" class="learn-card">
      <p class="text-ink-soft text-sm">Gramer {{ i + 1 }} / {{ lesson.grammar.length }}</p>
      <JpText
        :text="g.title"
        as="h2"
        class="text-primary border-negative my-2 border-s-4 ps-3 text-2xl leading-[1.9] font-bold"
      />
      <p class="text-[17px]" v-html="g.meaning" />
      <JpText
        :text="`接続：${g.form}`"
        as="div"
        class="bg-muted rounded-control my-3 block px-3 py-2 text-lg leading-[2.1]"
      />
      <p v-if="g.note" class="border-warning mb-3 border-s-4 ps-3 text-[15px]" v-html="g.note" />
      <div class="grid gap-2.5">
        <div
          v-for="(e, j) in g.examples"
          :key="j"
          class="border-hair rounded-control border border-s-4 border-s-primary px-4 py-2.5"
        >
          <JpText :text="e[0]" as="p" class="text-[1.3rem] leading-[2.2]" />
          <p class="text-[15px]"><RevealText :text="e[1]" /></p>
        </div>
      </div>
    </BaseCard>
    <BaseCard
      v-for="(b, i) in lesson.boxes ?? []"
      v-show="page === lesson.grammar.length + i"
      :key="`b${i}`"
      class="learn-card"
    >
      <JpText :text="b.title" as="h2" class="mb-3 text-xl font-bold" />
      <ul class="grid gap-1.5">
        <li
          v-for="(it, j) in b.items"
          :key="j"
          class="bg-muted rounded-control flex flex-wrap items-center gap-x-4 px-3 py-1.5"
        >
          <JpText :text="it[0]" class="min-w-32 text-xl leading-[2.1]" />
          <span class="text-[15px]"><RevealText :text="it[1]" /></span>
        </li>
      </ul>
    </BaseCard>
    <!-- One stamp per lesson, after its last grammar page -->
    <LearnedStamp v-if="page === grammarPages - 1" :section-id="lesson.id" />
    <PagerNav v-model="page" :count="grammarPages" />
  </div>

  <!-- Words: the list, then the game -->
  <div v-else-if="tab === 'words'" :key="tab" class="learn-open">
    <template v-if="!wordGame">
      <BaseButton block class="mb-4" @click="wordGame = true"
        ><AppIcon name="gamepad-2" class="me-1 inline size-[1.1em] shrink-0 -translate-y-px align-middle" aria-hidden="true" />Kelime
        oyunu ({{ lesson.words.length }} kelime)</BaseButton
      >
      <ul class="grid gap-1.5">
        <li
          v-for="(w, i) in lesson.words"
          :key="i"
          :style="{ '--stagger': i }"
          class="learn-card surface rounded-control flex flex-wrap items-center gap-x-4 px-3 py-1.5"
        >
          <JpText :text="w[0]" class="text-xl leading-[2.1]" :class="longWords ? 'min-w-44' : 'min-w-28'" />
          <span class="text-[15px]"><RevealText :text="w[1]" /></span>
        </li>
      </ul>
    </template>
    <template v-else>
      <BaseButton variant="ghost" size="sm" class="mb-3" @click="wordGame = false">← Kelime listesi</BaseButton>
      <MasteryQuiz
        :pool="wordPool"
        :build="buildWord"
        :storage-key="`${sitePage.path}${lesson.id}:words`"
        :label="(i: number) => `${lesson.words[i]![0]} · ${lesson.words[i]![1]}`"
      >
        <template #feedback="{ item }">
          <p class="mt-2">
            <JpText :text="lesson.words[item]![0]" class="text-xl" /> = <b>{{ lesson.words[item]![1] }}</b>
          </p>
        </template>
      </MasteryQuiz>
    </template>
  </div>

  <!-- Exercises: answers behind the blur -->
  <div v-else-if="tab === 'practice'" :key="tab" class="learn-open">
    <BaseCard v-for="(set, i) in lesson.exercises" v-show="page === i" :key="i" class="learn-card">
      <JpText :text="set.title" as="h2" class="mb-3 text-xl font-bold" />
      <div v-for="(e, j) in set.items" :key="j" class="border-hair mb-3 border-b pb-3 last:border-0">
        <p class="text-ink-soft text-sm">
          {{ j + 1 }}.<span v-if="e.hint"> {{ e.hint }}</span>
        </p>
        <JpText :text="e.q" as="p" class="text-[1.25rem] leading-[2.2]" />
        <p class="text-[17px]">
          → <span class="jp"><RevealText :text="e.a" /></span>
        </p>
        <p v-if="e.note" class="text-ink-soft text-sm" v-html="e.note" />
      </div>
    </BaseCard>
    <PagerNav v-if="lesson.exercises.length > 1" v-model="page" :count="lesson.exercises.length" />
  </div>

  <!-- Test -->
  <MasteryQuiz
    v-else
    :pool="quizPool"
    :build="buildQuiz"
    :storage-key="`${sitePage.path}${lesson.id}:quiz`"
    :label="(i: number) => lesson.quiz[i]!.q"
  />
</template>
