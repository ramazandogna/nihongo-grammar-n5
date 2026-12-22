<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import type { Summary } from '@/lib/dashboard'
import { dayKey } from '@/lib/study-log'
import AppIcon from '@/components/AppIcon.vue'

/**
 * A word from the teacher at the top of the home page: a greeting for the
 * time of day, then the one thing worth doing now, read from the reader's own
 * progress (a streak about to break, a test left half-way, words that keep
 * going wrong, a quiet day), and a second, gentler note when there is one.
 * Warm, short, never scolding.
 *
 * It floats over everything (sheets included) at the top of the screen like
 * a toast, never pushing the page down, and leaves by itself after a while
 * (held while pointed at or focused). Once a visit: it comes back in a new
 * browser session.
 *
 * Browser-only (it needs the summary); the prerendered page has no note.
 */
const { sum, tr } = defineProps<{ sum: Summary | null; tr: boolean }>()
const SEEN = 'nihongo-mentor:seen'
/** How long it stays, in ms. */
const STAY = 9000

const hour = ref<number | null>(null)
const closed = ref(true)
const held = ref(false)
let timer = 0
let left = STAY
let since = 0
function run() {
  window.clearTimeout(timer)
  since = Date.now()
  timer = window.setTimeout(close, left)
}
function hold(on: boolean) {
  if (closed.value || held.value === on) return
  held.value = on
  if (on) {
    window.clearTimeout(timer)
    left = Math.max(1500, left - (Date.now() - since))
  } else run()
}
onMounted(() => {
  hour.value = new Date().getHours()
  try {
    closed.value = sessionStorage.getItem(SEEN) === dayKey()
    sessionStorage.setItem(SEEN, dayKey())
  } catch {
    closed.value = false
  }
})
// Starts its clock once there is something to say.
watch(
  () => !!sum && !closed.value && hour.value !== null,
  (on) => on && run(),
  { immediate: true },
)
onBeforeUnmount(() => window.clearTimeout(timer))
function close() {
  window.clearTimeout(timer)
  closed.value = true
}

const L = (t: string, e: string) => (tr ? t : e)
const greeting = computed(() => {
  const h = hour.value ?? 12
  if (h < 5) return L('Geç oldu, kısa tutalım', 'It is late, let us keep it short')
  if (h < 12) return L('Günaydın', 'Good morning')
  if (h < 18) return L('İyi günler', 'Good afternoon')
  return L('İyi akşamlar', 'Good evening')
})

/** Every note that fits right now, most useful first. */
const notes = computed(() => {
  const s = sum
  if (!s) return []
  const out: string[] = []
  const t = s.today
  const h = hour.value ?? 12
  const extrasToday = t.extras.monoxer + t.extras.reading + t.extras.listening + t.extras.watching
  if (!t.points && s.streakDays > 0)
    out.push(
      L(
        `${s.streakDays} gündür bırakmadın. Bugün tek bir kısa test bile bu seriyi korur.`,
        `${s.streakDays} days without a break. One short test today keeps the streak going.`,
      ),
    )
  if (s.resume)
    out.push(
      L(
        `Bir testi %${s.resume.percent}'de bıraktın. Kaldığın yerden devam etmek en kolay başlangıç.`,
        `You left a test at ${s.resume.percent}%. Picking it up again is the easiest way to start.`,
      ),
    )
  if (s.weak.length >= 3)
    out.push(
      L(
        `${s.weak.length} şey tekrar bekliyor. Unutmadan önce birkaçına bakmak, yenisini öğrenmekten daha çok kazandırır.`,
        `${s.weak.length} things are waiting for review. A look before they fade is worth more than something new.`,
      ),
    )
  if (!t.points && !s.streakDays)
    out.push(
      L(
        'Bugün yeni bir başlangıç. 10 dakika, bir bölüm; gerisi kendiliğinden gelir.',
        'A fresh start today. Ten minutes, one section; the rest follows.',
      ),
    )
  if (s.accuracy !== null && s.answers >= 30 && s.accuracy < 60)
    out.push(
      L(
        `Doğruluğun %${s.accuracy}. Acele etme: yanlışlarını tekrar etmek hızdan çok işe yarar.`,
        `Your accuracy is ${s.accuracy}%. No rush: going over the misses helps more than speed.`,
      ),
    )
  if (t.points > 0 && !extrasToday && h >= 17)
    out.push(
      L(
        'Akşam için hafif bir şey: Monoxer, biraz okuma ya da Japonca bir video. Takvimden ekleyebilirsin.',
        'Something light for the evening: Monoxer, a little reading or a Japanese video. Add it in the calendar.',
      ),
    )
  if (t.points >= 15)
    out.push(L('Bugün harika iş çıkardın. Dinlenmek de öğrenmenin bir parçası.', 'Great work today. Rest is part of learning too.'))
  else if (s.accuracy !== null && s.answers >= 30 && s.accuracy >= 85)
    out.push(
      L(
        `Doğruluğun %${s.accuracy}; sağlam gidiyorsun. Bir üst konuya geçmenin tam zamanı.`,
        `Your accuracy is ${s.accuracy}%: solid. A good moment to move up a topic.`,
      ),
    )
  if (!out.length)
    out.push(L('Bugün ne çalışmak istersen aşağıda. Ben buradayım.', 'Whatever you want to study today is below. I am here.'))
  return out.slice(0, 2)
})
</script>

<template>
  <Teleport to="body">
  <Transition name="mentor" appear>
    <aside
      v-if="sum && hour !== null && !closed"
      class="mentor rounded-card flex gap-3 p-3.5"
      :class="{ 'is-held': held }"
      role="status"
      :aria-label="L('Hoca notu', 'A note from your teacher')"
      :style="{ '--stay': `${STAY}ms` }"
      @pointerenter="hold(true)"
      @pointerleave="hold(false)"
      @focusin="hold(true)"
      @focusout="hold(false)"
    >
      <span class="mentor-seal font-jp grid size-10 shrink-0 place-items-center rounded-full text-lg font-bold" aria-hidden="true">先</span>
      <div class="min-w-0 flex-1">
        <p class="text-sm font-extrabold">{{ greeting }}</p>
        <p class="mt-0.5 text-[15px] leading-snug">{{ notes[0] }}</p>
        <p v-if="notes[1]" class="mentor-soft mt-1.5 text-sm leading-snug">{{ notes[1] }}</p>
      </div>
      <button
        type="button"
        class="mentor-x focus-ring rounded-control -me-1 -mt-1 grid size-9 shrink-0 place-items-center"
        :aria-label="L('Kapat', 'Close')"
        @click="close"
      >
        <AppIcon name="x" class="size-4" aria-hidden="true" />
      </button>
      <!-- How long is left before it goes. -->
      <span class="mentor-time" aria-hidden="true" />
    </aside>
  </Transition>
  </Teleport>
</template>

<style scoped>
.mentor {
  position: fixed;
  z-index: 80;
  top: max(0.75rem, env(safe-area-inset-top));
  left: 50%;
  translate: -50% 0;
  width: min(30rem, calc(100vw - 1.5rem));
  overflow: hidden;
  box-shadow: 0 18px 40px -16px color-mix(in oklab, var(--color-ink) 45%, transparent);
  background:
    radial-gradient(90% 120% at 0% 0%, color-mix(in oklab, var(--color-warning) 14%, transparent), transparent 70%),
    color-mix(in oklab, var(--color-warning) 5%, var(--color-surface));
  backdrop-filter: blur(10px);
  border: 1px solid color-mix(in oklab, var(--color-warning) 28%, var(--color-hair));
}
/* A small red hanko: 先 (sensei). */
.mentor-seal {
  color: var(--color-negative);
  border: 2px solid currentColor;
  background: color-mix(in oklab, var(--color-negative) 8%, var(--color-surface));
  rotate: -6deg;
}
.mentor-soft,
.mentor-x {
  color: var(--color-ink-soft);
}
.mentor-time {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 3px;
  transform-origin: left;
  background: color-mix(in oklab, var(--color-warning) 60%, transparent);
  animation: mentor-time var(--stay) linear forwards;
}
.mentor.is-held .mentor-time {
  animation-play-state: paused;
}
@keyframes mentor-time {
  to {
    scale: 0 1;
  }
}
.mentor-enter-active {
  transition:
    opacity 0.6s var(--ease-out-soft, ease) 0.3s,
    translate 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.3s;
}
.mentor-leave-active {
  transition:
    opacity 0.3s ease,
    translate 0.3s ease;
}
.mentor-enter-from,
.mentor-leave-to {
  opacity: 0;
  translate: -50% -16px;
}
@media (prefers-reduced-motion: no-preference) {
  .mentor-enter-active .mentor-seal {
    animation: seal-stamp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s backwards;
  }
}
@keyframes seal-stamp {
  from {
    opacity: 0;
    scale: 1.6;
    rotate: -20deg;
  }
}
</style>
