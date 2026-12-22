<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { BaseButton, BaseCard } from 'rei-kit'

import JpText from '@/components/JpText.vue'
import { notation, plain } from '@/lib/ruby'
import { boxSource, isAccepted } from '@/pages/chukyu1/lib'
import AppIcon from '@/components/AppIcon.vue'

/**
 * "Kâğıt modu": one of the teacher's worksheets as it is on paper — the
 * instruction, the word box, the numbered sentences — with the blanks filled
 * by tapping a word from the box (or, for the keigo practice sheets that have
 * no box, by writing the polite form). "Kontrol et" marks every line.
 */
export interface SheetItem {
  n: number
  q: string
  answer: string
  accepted?: string[]
  kanji?: string
  reading?: string
  note_tr?: string
}
export interface Sheet {
  instruction?: string
  box?: string[]
  items?: SheetItem[]
  example?: { q: string; answer: string }
  /** The definition sheet: one question, choices ア–エ. */
  q?: string
  choices?: Record<string, string>
  answer?: string
  data_status?: string
  note_tr?: string
}
const { sheet, title } = defineProps<{ sheet: Sheet; title: string }>()
const emit = defineEmits<{ checked: [results: { n: number; ok: boolean }[]] }>()

const inferred = computed(() => sheet.data_status === 'inferred')
const items = computed(() => sheet.items ?? [])
const kind = computed<'box' | 'write' | 'choice'>(() => (sheet.choices ? 'choice' : sheet.box?.length ? 'box' : 'write'))

/** Box sheets: the word put in each blank. Write sheets: the text typed. Choice: the letter. */
const filled = ref<Record<number, string>>({})
const active = ref<number | null>(null)
const checked = ref(false)
function reset() {
  filled.value = {}
  checked.value = false
  active.value = items.value[0]?.n ?? null
}
watch(() => sheet, reset, { immediate: true })

const used = computed(() => new Set(Object.values(filled.value)))
function nextEmpty(after: number) {
  const ns = items.value.map((x) => x.n)
  const order = [...ns.filter((n) => n > after), ...ns.filter((n) => n <= after)]
  return order.find((n) => !filled.value[n]) ?? null
}
function choose(word: string) {
  if (checked.value) return
  const n = active.value ?? nextEmpty(0)
  if (n === null) return
  // A word sits in one blank only: take it out of the other.
  for (const [k, v] of Object.entries(filled.value)) if (v === word) delete filled.value[Number(k)]
  filled.value[n] = word
  active.value = nextEmpty(n)
}
function tapBlank(n: number) {
  if (checked.value) return
  if (filled.value[n]) delete filled.value[n]
  active.value = n
}

function right(it: SheetItem): boolean {
  const v = filled.value[it.n] ?? ''
  if (kind.value === 'box') return v !== '' && (isAccepted(v, it.answer, it.accepted) || boxSource(it, sheet.box ?? []) === v)
  return isAccepted(v, it.answer, it.accepted)
}
const choiceRight = computed(() => filled.value[0] === sheet.answer)
const allFilled = computed(() =>
  kind.value === 'choice' ? !!filled.value[0] : items.value.every((it) => (filled.value[it.n] ?? '').trim()),
)
const score = computed(() =>
  kind.value === 'choice' ? (choiceRight.value ? 1 : 0) : items.value.filter((it) => right(it)).length,
)
function check() {
  checked.value = true
  active.value = null
  emit(
    'checked',
    kind.value === 'choice' ? [{ n: 0, ok: choiceRight.value }] : items.value.map((it) => ({ n: it.n, ok: right(it) })),
  )
}
/** The sentence around its blank: text before, text after. */
const parts = (q: string) => {
  const i = q.indexOf('（　）')
  return i < 0 ? [q, ''] : [q.slice(0, i), q.slice(i + 3)]
}
/** The answer shown after checking, with its kanji/reading when the sheet gives one. */
const shownAnswer = (it: SheetItem) => {
  const extra = it.kanji && it.kanji !== it.answer ? it.kanji : it.reading && it.reading !== it.answer ? it.reading : ''
  return extra ? `${it.answer}（${extra}）` : it.answer
}
</script>

<template>
  <div class="grid gap-3">
    <BaseCard class="paper">
      <div class="mb-2 flex flex-wrap items-center gap-2">
        <h3 class="font-bold">{{ title }}</h3>
        <span
          v-if="inferred"
          class="bg-warning/15 text-ink-warning rounded-full px-2 py-0.5 text-xs font-semibold"
          title="Kâğıtta cevaplar boştu; en olası cevap. Öğretmenin anahtarından farklı olabilir."
          >tahmini cevap</span
        >
      </div>
      <JpText v-if="sheet.instruction" :text="sheet.instruction" as="p" class="mb-3 text-[1.05rem] leading-[2.1]" />
      <p v-if="sheet.note_tr" class="text-ink-soft mb-3 text-sm">{{ sheet.note_tr }}</p>

      <!-- The word box ［ ］ -->
      <div v-if="kind === 'box'" class="border-ink/40 rounded-control mb-4 border-2 p-2">
        <p class="text-ink-soft mb-1.5 text-xs">Kutudan bir kelimeye dokun → seçili boşluğa yazılır</p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="w in sheet.box"
            :key="w"
            type="button"
            class="control focus-ring rounded-control press jp px-3 py-1 text-lg leading-[2] [--control-border-width:2px]"
            :class="used.has(w) ? 'opacity-45' : ''"
            :disabled="checked"
            :aria-pressed="used.has(w)"
            @click="choose(w)"
            v-html="notation(w)"
          />
        </div>
      </div>

      <!-- Worked example of a keigo sheet -->
      <div v-if="sheet.example" class="bg-muted rounded-control mb-3 px-3 py-2">
        <p class="text-ink-soft text-xs">例</p>
        <JpText :text="sheet.example.q" as="p" class="leading-[2.1]" />
        <JpText :text="`→ ${sheet.example.answer}`" as="p" class="text-primary leading-[2.1] font-semibold" />
      </div>

      <!-- The definition question -->
      <template v-if="kind === 'choice'">
        <JpText :text="sheet.q ?? ''" as="p" class="mb-3 text-[1.15rem] leading-[2.1]" />
        <div class="grid gap-2">
          <button
            v-for="(text, letter) in sheet.choices"
            :key="letter"
            type="button"
            class="control focus-ring rounded-control press jp px-3 py-2 text-start text-[1.05rem] leading-[2] [--control-border-width:2px]"
            :class="[
              checked && letter === sheet.answer ? 'opt-hit' : '',
              checked && filled[0] === letter && letter !== sheet.answer ? 'opt-miss' : '',
              !checked && filled[0] === letter ? 'ring-primary ring-2' : '',
            ]"
            :aria-pressed="filled[0] === letter"
            :disabled="checked"
            @click="filled[0] = String(letter)"
          >
            <b class="me-2">{{ letter }}</b><span v-html="notation(text)" />
          </button>
        </div>
      </template>

      <!-- Numbered lines -->
      <ol v-else class="grid gap-3">
        <li v-for="it in items" :key="it.n" class="flex gap-2">
          <span class="text-ink-soft w-5 shrink-0 pt-1.5 text-sm font-semibold">{{ it.n }}.</span>
          <div class="min-w-0 flex-1">
            <p v-if="kind === 'box'" class="jp text-[1.1rem] leading-[2.3]" lang="ja">
              <span v-html="notation(parts(it.q)[0]!)" /><button
                type="button"
                class="focus-ring rounded-control mx-0.5 inline-flex min-h-9 min-w-[5.5em] items-center justify-center border-b-2 px-1.5 align-middle"
                :class="[
                  active === it.n && !checked ? 'border-primary bg-primary/10' : 'border-ink/50',
                  checked ? (right(it) ? 'text-ink-positive border-positive' : 'text-negative border-negative') : '',
                ]"
                :aria-label="filled[it.n] ? `${it.n}. boşluk: ${filled[it.n]} (dokun: temizle)` : `${it.n}. boşluk (seç)`"
                :disabled="checked"
                @click="tapBlank(it.n)"
              >
                <span v-if="filled[it.n]" v-html="notation(filled[it.n]!)" /><span v-else class="text-ink-soft">（　）</span></button
              ><span v-html="notation(parts(it.q)[1]!)" />
            </p>
            <template v-else>
              <JpText :text="it.q" as="p" class="text-[1.1rem] leading-[2.2]" />
              <label class="sr-only" :for="`ws-${it.n}`">{{ it.n }}. cevap</label>
              <input
                :id="`ws-${it.n}`"
                v-model="filled[it.n]"
                lang="ja"
                autocomplete="off"
                spellcheck="false"
                placeholder="→ 敬語で…"
                class="control focus-ring rounded-control jp mt-1 min-h-11 w-full px-3 py-1.5 text-lg [--control-border-width:2px]"
                :class="checked ? (right(it) ? 'opt-hit' : 'opt-miss') : ''"
                :readonly="checked"
              />
            </template>
            <div v-if="checked" class="mt-1 flex items-start gap-1.5 text-[15px]">
              <AppIcon
                :name="right(it) ? 'check' : 'x'"
                class="mt-1 size-4 shrink-0"
                :class="right(it) ? 'text-ink-positive' : 'text-negative'"
                aria-hidden="true"
              />
              <span class="min-w-0">
                <span class="jp" lang="ja" v-html="notation(shownAnswer(it))" />
                <span v-if="it.accepted && it.accepted.length > 1" class="text-ink-soft block text-sm">
                  Kabul: <span class="jp" lang="ja">{{ it.accepted.map((a) => plain(a)).join(' ／ ') }}</span>
                </span>
                <span v-if="it.note_tr" class="text-ink-soft block text-sm">{{ it.note_tr }}</span>
              </span>
            </div>
          </div>
        </li>
      </ol>
    </BaseCard>

    <p v-if="checked" class="text-center font-bold" role="status">
      {{ score }}/{{ kind === 'choice' ? 1 : items.length }} doğru
    </p>
    <div class="flex gap-3">
      <BaseButton variant="secondary" class="flex-1" @click="reset"
        ><AppIcon name="rotate-ccw" class="size-4" aria-hidden="true" /> Temizle</BaseButton
      >
      <BaseButton v-if="!checked" class="flex-1" :disabled="!allFilled" @click="check">Kontrol et</BaseButton>
    </div>
  </div>
</template>
