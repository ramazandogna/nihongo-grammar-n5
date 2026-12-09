<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Check, Dices, Eye, EyeOff, RotateCcw, Shuffle } from 'lucide-vue-next'
import { BaseBadge, BaseButton, BaseCard, SegmentedControl } from 'rei-kit'

import JpText from '@/components/JpText.vue'
import MissingCard from '@/components/chukyu/MissingCard.vue'
import { bumpRehearsal, getProgress, progressTick } from '@/pages/chukyu1/lib'
import { plain } from '@/lib/ruby'
import { logSession } from '@/lib/study-log'
import { requestSync } from '@/lib/sync'

/**
 * The 14 Dec role-play prep: one card per set (A/B/C). A set's dialogue can be
 * read whole, stepped through line by line, or rehearsed with the learner's
 * own lines hidden ("say it first, then open"). "Sınav simülasyonu" draws a
 * set at random, as the teacher will. Reaching the end of a rehearsal counts
 * it (progress + study diary).
 */
type SetId = 'A' | 'B' | 'C'
const { sets, passCriteria, selfCheck } = defineProps<{
  sets: { id: SetId; label: string; status: string; dialogue?: any; roleplay?: any }[]
  passCriteria: string[]
  selfCheck?: string[]
}>()

const EXAM = 'biz_roleplay'

interface Line {
  s: string
  jp: string
  blank?: string
  inferred?: boolean
  note_tr?: string
}
interface Dialogue {
  title_jp?: string
  roles?: Record<string, string>
  lines?: Line[]
  data_status?: string
  note_tr?: string
}
interface Roleplay {
  situation_tr?: string
  must_use?: string[]
  card_A_jp?: string
  card_B_jp?: string
  your_role?: string
  checklist_to_confirm_tr?: string[]
  turkey_variant_tr?: string
  self_check_jp?: string[]
  textbook?: string
  data_status?: string
}

/* ── Which set ─────────────────────────────────────────────────────────── */
const active = ref<SetId>(sets[0]?.id ?? 'A')
const cur = computed(() => sets.find((s) => s.id === active.value) ?? sets[0])
const dlg = computed(() => (cur.value?.dialogue ?? null) as Dialogue | null)
const rp = computed(() => (cur.value?.roleplay ?? null) as Roleplay | null)
const missing = computed(() => !cur.value || cur.value.status === 'missing' || !dlg.value?.lines?.length)
const lines = computed(() => dlg.value?.lines ?? [])
/* ── Which speaker is me ───────────────────────────────────────────────── */
const roleKeys = computed(() => Object.keys(dlg.value?.roles ?? {}))
function defaultMe(): string {
  const roles = dlg.value?.roles ?? {}
  const keys = Object.keys(roles)
  if (rp.value?.your_role && keys.includes(rp.value.your_role)) return rp.value.your_role
  return keys.find((k) => /\bsen\b/i.test(roles[k] ?? '')) ?? keys[0] ?? 'A'
}
const me = ref('A')
const roleOptions = computed(() =>
  roleKeys.value.map((k) => ({
    value: k,
    label: `${k} · ${plain(dlg.value?.roles?.[k] ?? '').replace(/[（(].*$/, '')}`,
  })),
)
const roleName = (k: string) => dlg.value?.roles?.[k] ?? k
const card = (k: string) => (k === 'A' ? rp.value?.card_A_jp : k === 'B' ? rp.value?.card_B_jp : undefined)

/* ── Mode and stepping ─────────────────────────────────────────────────── */
type Mode = 'read' | 'step' | 'self'
const mode = ref<Mode>('self')
const modeOptions = [
  { value: 'self' as Mode, label: 'Önce sen söyle' },
  { value: 'step' as Mode, label: 'Satır satır' },
  { value: 'read' as Mode, label: 'Tümü' },
]
/** How many lines are on screen in the step modes. */
const shown = ref(1)
/** Lines of mine opened in "say it first" mode. */
const opened = ref<Set<number>>(new Set())
const startedAt = ref<number | null>(null)
const counted = ref(false)
const sim = ref(false)

function reset() {
  shown.value = 1
  opened.value = new Set()
  startedAt.value = null
  counted.value = false
}
watch(active, () => {
  me.value = defaultMe()
  reset()
})
watch([mode, me], reset)
onMounted(() => {
  me.value = defaultMe()
  loadChecks()
})

const isMine = (i: number) => lines.value[i]?.s === me.value
const veiled = (i: number) => mode.value === 'self' && isMine(i) && !opened.value.has(i)
const visible = (i: number) => mode.value === 'read' || i < shown.value
const lastIx = computed(() => Math.min(shown.value, lines.value.length) - 1)
const atEnd = computed(
  () => mode.value !== 'read' && shown.value >= lines.value.length && !veiled(lines.value.length - 1),
)

const listEl = ref<HTMLElement | null>(null)
const reduceMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
async function scrollToLast() {
  await nextTick()
  const el = listEl.value?.querySelector<HTMLElement>(`[data-line="${lastIx.value}"]`)
  el?.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' })
}

function open(i: number) {
  if (startedAt.value === null) startedAt.value = Date.now()
  opened.value = new Set(opened.value).add(i)
}
/** The one button under the dialogue: open my hidden line, else show the next one. */
function next() {
  if (startedAt.value === null) startedAt.value = Date.now()
  if (veiled(lastIx.value)) open(lastIx.value)
  else if (shown.value < lines.value.length) shown.value++
  scrollToLast()
}
const nextLabel = computed(() => {
  if (veiled(lastIx.value)) return 'Söyledim, aç'
  const n = lines.value[shown.value]
  if (!n) return 'Sonraki satır'
  return mode.value === 'self' && n.s === me.value ? 'Sıra sende →' : 'Sonraki satır →'
})

/** Blanks in the dialogue are marked ［…］; show them as highlighted words. */
const marked = (s: string) => s.replace(/［([^］]+)］/g, '[[$1]]')

/* ── Rehearsal counts ──────────────────────────────────────────────────── */
const counts = computed<Record<string, number>>(() => {
  void progressTick.value
  return { ...getProgress().per_exam[EXAM]?.roleplay_rehearsals }
})
function finish() {
  if (counted.value) return
  const minutes = Math.max(1, Math.round((Date.now() - (startedAt.value ?? Date.now())) / 60000))
  bumpRehearsal(EXAM, active.value, minutes)
  logSession({ kind: 'roleplay', exam: EXAM, minutes })
  counted.value = true
  sim.value = false
}
function again() {
  reset()
  scrollToLast()
}

/* ── Exam simulation ───────────────────────────────────────────────────── */
function simulate() {
  const pick = sets[Math.floor(Math.random() * sets.length)]
  if (!pick) return
  sim.value = true
  mode.value = 'self'
  active.value = pick.id
  me.value = defaultMe()
  reset()
  nextTick(() =>
    listEl.value?.closest('section')?.scrollIntoView({ block: 'start', behavior: reduceMotion() ? 'auto' : 'smooth' }),
  )
}

/* ── Checklists (kept per set) ─────────────────────────────────────────── */
const checkKey = (id: string) => `nihongo-chukyu1:rp-check:${id}`
const checks = ref<Record<string, string[]>>({})
function loadChecks() {
  const out: Record<string, string[]> = {}
  for (const s of sets) {
    try {
      const v = JSON.parse(localStorage.getItem(checkKey(s.id)) ?? '[]') as unknown
      out[s.id] = Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
    } catch {
      out[s.id] = []
    }
  }
  checks.value = out
}
const isChecked = (k: string) => checks.value[active.value]?.includes(k) ?? false
function toggleCheck(k: string) {
  const list = checks.value[active.value] ?? []
  const next = list.includes(k) ? list.filter((x) => x !== k) : [...list, k]
  checks.value = { ...checks.value, [active.value]: next }
  try {
    localStorage.setItem(checkKey(active.value), JSON.stringify(next))
    requestSync()
  } catch {
    // Kept for this visit only.
  }
}
function clearChecks() {
  checks.value = { ...checks.value, [active.value]: [] }
  try {
    localStorage.removeItem(checkKey(active.value))
  } catch {
    // ignore
  }
}
const selfList = computed(() => rp.value?.self_check_jp ?? selfCheck ?? [])
const checklists = computed(() => [
  { id: 'p', title: 'Geçme ölçütleri (合格基準)', items: passCriteria },
  { id: 's', title: 'Kendini kontrol et (セルフチェック)', items: selfList.value },
])
const doneCount = computed(() => checks.value[active.value]?.length ?? 0)
const totalChecks = computed(() => passCriteria.length + selfList.value.length)

/* The missing card's wording comes from the data; nothing invented. */
const missingFormat = computed(() => {
  const parts = [rp.value?.textbook ? `Ders kitabı ${rp.value.textbook}.` : '', cur.value?.label ?? '']
  return parts.filter(Boolean).join(' ')
})

/* Keep the timer for a simulation honest when the tab is hidden. */
const now = ref(Date.now())
let tick: ReturnType<typeof setInterval> | undefined
const onVis = () => (now.value = Date.now())
onMounted(() => {
  tick = setInterval(() => (now.value = Date.now()), 1000)
  document.addEventListener('visibilitychange', onVis)
})
onBeforeUnmount(() => {
  clearInterval(tick)
  document.removeEventListener('visibilitychange', onVis)
})
const elapsed = computed(() => {
  if (startedAt.value === null) return '0:00'
  const s = Math.max(0, Math.floor((now.value - startedAt.value) / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
})
</script>

<template>
  <section class="grid min-w-0 gap-4">
    <!-- Set picker + simulation -->
    <BaseCard class="min-w-0">
      <div class="flex min-w-0 flex-wrap items-center gap-2">
        <h3 class="min-w-0 flex-1 text-lg font-bold">Rol yapma setleri</h3>
        <span class="text-ink-soft text-sm tabular-nums">
          Prova: {{ Object.values(counts).reduce((a, b) => a + (Number(b) || 0), 0) }}
        </span>
      </div>
      <div class="mt-3 grid grid-cols-3 gap-2">
        <button
          v-for="s in sets"
          :key="s.id"
          type="button"
          class="focus-ring rounded-control border-hair grid min-w-0 gap-0.5 border px-2 py-2 text-center"
          :class="active === s.id ? 'border-primary bg-muted ring-primary ring-1' : 'bg-surface'"
          :aria-pressed="active === s.id"
          @click="active = s.id"
        >
          <span class="text-xl font-bold">{{ s.id }}</span>
          <span class="text-xs" :class="s.status === 'missing' ? 'text-warning font-semibold' : 'text-ink-soft'">
            {{ s.status === 'missing' ? 'Veri eksik' : `${counts[s.id] ?? 0} prova` }}
          </span>
        </button>
      </div>
      <BaseButton class="mt-3" block @click="simulate">
        <Dices class="size-4" aria-hidden="true" /> Sınav simülasyonu (rastgele set)
      </BaseButton>
    </BaseCard>

    <div
      v-if="sim"
      role="status"
      class="rounded-control border-primary bg-muted flex items-start gap-2 border-s-4 px-3 py-2 text-[15px]"
    >
      <Shuffle class="text-primary mt-1 size-4 shrink-0" aria-hidden="true" />
      <span class="min-w-0 flex-1">
        <b>Set {{ active }}</b> çıktı. Kitaba bakmadan, kendi satırlarını önce sesli söyle, sonra aç.
        <span class="tabular-nums">· {{ elapsed }}</span>
      </span>
      <BaseButton variant="ghost" size="xs" @click="sim = false">Kapat</BaseButton>
    </div>

    <!-- Missing set -->
    <MissingCard
      v-if="missing"
      :exam-id="EXAM"
      :title="`Set ${active} · ${rp?.textbook ?? ''}`"
      :format-tr="missingFormat || 'Bu setin içeriği verilmedi.'"
    />

    <template v-else>
      <!-- Situation and cards -->
      <BaseCard class="min-w-0">
        <div class="flex min-w-0 flex-wrap items-center gap-2">
          <JpText v-if="dlg?.title_jp" :text="dlg.title_jp" as="h3" class="min-w-0 flex-1 text-lg font-bold" />
          <BaseBadge tone="success">Doğrulandı</BaseBadge>
        </div>
        <p class="text-ink-soft mt-1 text-sm">{{ cur?.label }}</p>
        <p v-if="rp?.situation_tr" class="mt-3 text-[15px]">{{ rp.situation_tr }}</p>

        <div v-if="rp?.card_A_jp || rp?.card_B_jp" class="mt-3 grid gap-2">
          <template v-for="k in ['A', 'B']" :key="k">
            <div
              v-if="card(k)"
              class="rounded-control min-w-0 px-3 py-2"
              :class="k === me ? 'bg-muted border-primary border-s-4' : 'border-hair border'"
            >
              <p class="text-ink-soft text-xs font-semibold">
                Rol kartı {{ k }}{{ k === me ? ' · senin kartın' : ' · öğretmen' }}
              </p>
              <JpText :text="card(k)!" as="p" class="text-jp-body" />
            </div>
          </template>
        </div>

        <template v-if="rp?.must_use?.length">
          <p class="text-ink-soft mt-3 mb-1 text-sm font-semibold">Mutlaka kullan</p>
          <ul class="flex flex-wrap gap-1.5">
            <li v-for="w in rp.must_use" :key="w" class="bg-muted rounded-control px-2 py-1">
              <JpText :text="w" class="text-[15px]" />
            </li>
          </ul>
        </template>

        <template v-if="rp?.checklist_to_confirm_tr?.length">
          <p class="text-ink-soft mt-3 mb-1 text-sm font-semibold">Sorman / teyit etmen gerekenler</p>
          <ul class="grid list-disc gap-1 ps-5 text-[15px]">
            <li v-for="(c, i) in rp.checklist_to_confirm_tr" :key="i"><JpText :text="c" /></li>
          </ul>
        </template>
        <p v-if="rp?.turkey_variant_tr" class="bg-muted rounded-control mt-3 px-3 py-2 text-sm">
          <JpText :text="rp.turkey_variant_tr" />
        </p>
      </BaseCard>

      <!-- The dialogue -->
      <BaseCard class="min-w-0">
        <div class="grid gap-3">
          <SegmentedControl v-model="mode" :options="modeOptions" />
          <div v-if="roleOptions.length > 1" class="grid gap-1">
            <span class="text-ink-soft text-sm font-semibold">Benim rolüm</span>
            <SegmentedControl v-model="me" :options="roleOptions" />
          </div>
        </div>

        <ol ref="listEl" class="mt-4 grid gap-2" aria-live="polite">
          <template v-for="(l, i) in lines" :key="i">
            <li
              v-if="visible(i)"
              :data-line="i"
              class="rp-line flex min-w-0 gap-2"
              :class="isMine(i) ? 'flex-row-reverse' : ''"
            >
              <span
                class="grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold"
                :class="isMine(i) ? 'bg-primary text-on-primary' : 'bg-muted text-ink-soft'"
                :title="plain(roleName(l.s))"
                >{{ l.s }}</span
              >
              <div
                class="rounded-card min-w-0 px-3 py-2"
                :class="isMine(i) ? 'bg-muted border-primary border-e-4' : 'border-hair border'"
              >
                <button
                  v-if="veiled(i)"
                  type="button"
                  class="veil veiled focus-ring rounded-cell block w-full text-start"
                  aria-label="Önce kendin söyle, sonra aç"
                  @click="open(i)"
                >
                  <span aria-hidden="true"><JpText :text="marked(l.jp)" class="text-jp-body" /></span>
                </button>
                <div v-else :class="mode === 'self' && isMine(i) ? 'veil is-open' : ''">
                  <JpText :text="marked(l.jp)" class="text-jp-body" />
                </div>
                <div v-if="!veiled(i) && (l.inferred || l.note_tr)" class="mt-1 flex flex-wrap items-center gap-2">
                  <BaseBadge v-if="l.inferred" tone="warning">tahmini cevap</BaseBadge>
                  <span v-if="l.note_tr" class="text-ink-soft text-xs">{{ l.note_tr }}</span>
                </div>
              </div>
            </li>
          </template>
        </ol>

        <p v-if="dlg?.note_tr" class="text-ink-soft mt-3 text-xs">{{ dlg.note_tr }}</p>

        <div v-if="mode !== 'read'" class="mt-4 grid gap-2">
          <template v-if="!atEnd">
            <BaseButton block @click="next">
              <Eye v-if="veiled(lastIx)" class="size-4" aria-hidden="true" />{{ nextLabel }}
            </BaseButton>
            <p class="text-ink-soft text-center text-xs tabular-nums">
              {{ Math.min(shown, lines.length) }}/{{ lines.length }} satır
              <template v-if="mode === 'self'">
                · <EyeOff class="inline size-3.5" aria-hidden="true" /> kendi satırların gizli</template
              >
            </p>
          </template>
          <template v-else>
            <BaseButton v-if="!counted" block variant="positive" @click="finish">
              <Check class="size-4" aria-hidden="true" /> Provayı bitir (+1)
            </BaseButton>
            <p v-else role="status" class="text-positive text-center text-sm font-semibold">
              Prova kaydedildi · Set {{ active }}: {{ counts[active] ?? 0 }} prova
            </p>
            <BaseButton block variant="secondary" @click="again">
              <RotateCcw class="size-4" aria-hidden="true" /> Baştan
            </BaseButton>
          </template>
        </div>
      </BaseCard>
    </template>

    <!-- Checklists -->
    <BaseCard class="min-w-0">
      <div class="flex items-center gap-2">
        <h3 class="min-w-0 flex-1 text-lg font-bold">Kontrol listesi</h3>
        <span class="text-ink-soft text-sm tabular-nums">{{ doneCount }}/{{ totalChecks }}</span>
      </div>
      <template v-for="cl in checklists" :key="cl.id">
        <template v-if="cl.items.length">
          <p class="text-ink-soft mt-3 mb-1 text-sm font-semibold">{{ cl.title }}</p>
          <ul class="grid gap-1.5">
            <li v-for="(it, i) in cl.items" :key="i">
              <button
                type="button"
                role="checkbox"
                :aria-checked="isChecked(`${cl.id}${i}`)"
                class="focus-ring rounded-control flex min-h-11 w-full min-w-0 items-start gap-3 px-2 py-1.5 text-start"
                :class="isChecked(`${cl.id}${i}`) ? 'bg-muted' : ''"
                @click="toggleCheck(`${cl.id}${i}`)"
              >
                <span
                  class="mt-1.5 grid size-6 shrink-0 place-items-center rounded-full border-2"
                  :class="isChecked(`${cl.id}${i}`) ? 'bg-positive border-positive text-on-positive' : 'border-hair'"
                  aria-hidden="true"
                >
                  <Check v-if="isChecked(`${cl.id}${i}`)" class="size-4" />
                </span>
                <JpText :text="it" class="min-w-0 flex-1 text-[17px] leading-[2]" />
              </button>
            </li>
          </ul>
        </template>
      </template>
      <BaseButton v-if="doneCount" variant="ghost" size="sm" class="mt-2" @click="clearChecks">
        <RotateCcw class="size-4" aria-hidden="true" /> İşaretleri temizle
      </BaseButton>
    </BaseCard>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .rp-line {
    animation: rp-in var(--motion-medium) var(--ease-out-soft);
  }
}
@keyframes rp-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}
</style>
