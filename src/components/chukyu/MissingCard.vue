<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { BaseBadge, BaseButton, BaseCard, BaseTextarea } from 'rei-kit'

import JpText from '@/components/JpText.vue'
import { requestSync } from '@/lib/sync'
import AppIcon from '@/components/AppIcon.vue'

/**
 * A prep card for an exam whose content the learner has not given yet: the
 * format, a few strategy lines, and a place to add their own text notes and
 * photos (e.g. of the textbook page). Kept in this browser under
 * `nihongo-chukyu1:notes:<examId>`; photos are shrunk to ≤1280px JPEG first so
 * a handful fit in storage.
 */
const { examId, strategy = [] } = defineProps<{
  examId: string
  title: string
  formatTr: string
  strategy?: string[]
}>()

interface Note {
  id: string
  kind: 'text' | 'photo'
  text?: string
  src?: string
  at: string
}

const key = computed(() => `nihongo-chukyu1:notes:${examId}`)
const notes = ref<Note[]>([])
const adding = ref(false)
const draft = ref('')
const busy = ref(false)
const warn = ref('')
const fileInput = ref<HTMLInputElement | null>(null)

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(key.value) ?? '[]') as unknown
    notes.value = Array.isArray(v) ? (v as Note[]).filter((n) => n && typeof n === 'object' && n.id) : []
  } catch {
    notes.value = []
  }
}
onMounted(load)
watch(key, load)

/** Save the list; false (and a warning) when the browser would not keep it. */
function save(next: Note[]): boolean {
  try {
    localStorage.setItem(key.value, JSON.stringify(next))
    notes.value = next
    warn.value = ''
    requestSync()
    return true
  } catch (e) {
    const quota = e instanceof DOMException && (e.name === 'QuotaExceededError' || e.code === 22)
    warn.value = quota
      ? 'Tarayıcı depolama alanı dolu: bu not kaydedilmedi. Birkaç fotoğrafı silip yeniden dene.'
      : 'Not kaydedilemedi (tarayıcı depolamaya izin vermiyor).'
    return false
  }
}

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`

function addText() {
  const text = draft.value.trim()
  if (!text) return
  if (save([...notes.value, { id: uid(), kind: 'text', text, at: new Date().toISOString() }])) draft.value = ''
}

/** A photo as a JPEG data URL, its longer side at most 1280px. */
async function downscale(file: File, max = 1280): Promise<string> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.decoding = 'async'
    img.src = url
    await img.decode()
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight))
    const w = Math.max(1, Math.round(img.naturalWidth * scale))
    const h = Math.max(1, Math.round(img.naturalHeight * scale))
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('no canvas')
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, w, h)
    ctx.drawImage(img, 0, 0, w, h)
    return canvas.toDataURL('image/jpeg', 0.8)
  } finally {
    URL.revokeObjectURL(url)
  }
}

async function onFiles(e: Event) {
  const input = e.target as HTMLInputElement
  const files = [...(input.files ?? [])].filter((f) => f.type.startsWith('image/'))
  input.value = ''
  if (!files.length) return
  busy.value = true
  try {
    for (const f of files) {
      let src: string
      try {
        src = await downscale(f)
      } catch {
        warn.value = `“${f.name}” açılamadı; başka bir fotoğraf dene.`
        continue
      }
      if (!save([...notes.value, { id: uid(), kind: 'photo', src, at: new Date().toISOString() }])) break
    }
  } finally {
    busy.value = false
  }
}

function remove(id: string) {
  save(notes.value.filter((n) => n.id !== id))
}

const when = (iso: string) => {
  try {
    return new Date(iso).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  } catch {
    return ''
  }
}
</script>

<template>
  <BaseCard class="min-w-0 border-s-4 border-s-warning">
    <div class="flex min-w-0 flex-wrap items-center gap-2">
      <JpText :text="title" as="h3" class="min-w-0 flex-1 text-lg font-bold" />
      <BaseBadge tone="warning">Veri eksik</BaseBadge>
    </div>

    <p class="text-ink-soft mt-3 mb-1 text-sm font-semibold">Sınav biçimi</p>
    <p class="text-[15px]">{{ formatTr }}</p>

    <template v-if="strategy.length">
      <p class="text-ink-soft mt-3 mb-1 text-sm font-semibold">Strateji</p>
      <ul class="grid list-disc gap-1 ps-5 text-[15px]">
        <li v-for="(s, i) in strategy" :key="i"><JpText :text="s" /></li>
      </ul>
    </template>

    <!-- The learner's own material -->
    <template v-if="notes.length">
      <p class="text-ink-soft mt-4 mb-2 text-sm font-semibold">Eklediğin içerik ({{ notes.length }})</p>
      <ul class="grid gap-2">
        <li v-for="n in notes" :key="n.id" class="bg-muted rounded-control min-w-0 p-3">
          <p v-if="n.kind === 'text'" class="jp text-[15px] whitespace-pre-wrap" lang="ja">{{ n.text }}</p>
          <img
            v-else
            :src="n.src"
            alt="Eklenen fotoğraf"
            loading="lazy"
            class="rounded-control block h-auto max-w-full"
          />
          <div class="mt-2 flex items-center gap-2">
            <span class="text-ink-soft text-xs tabular-nums">{{ when(n.at) }}</span>
            <BaseButton
              variant="ghost"
              size="sm"
              class="ms-auto"
              :aria-label="n.kind === 'photo' ? 'Fotoğrafı sil' : 'Notu sil'"
              @click="remove(n.id)"
            >
              <AppIcon name="trash-2" class="size-4" aria-hidden="true" /> Sil
            </BaseButton>
          </div>
        </li>
      </ul>
    </template>

    <p v-if="warn" role="alert" class="text-negative mt-3 flex items-start gap-2 text-sm">
      <AppIcon name="triangle-alert" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />{{ warn }}
    </p>

    <BaseButton v-if="!adding" class="mt-4" block variant="secondary" @click="adding = true">
      <AppIcon name="notebook-pen" class="size-4" aria-hidden="true" /> Veri eksik, içerik ekle
    </BaseButton>
    <div v-else class="mt-4 grid gap-2">
      <BaseTextarea v-model="draft" label="Not (metin, kalıp listesi, öğretmenin söyledikleri…)" :rows="4" lang="ja" />
      <div class="flex flex-wrap gap-2">
        <BaseButton class="min-w-0 flex-1" :disabled="!draft.trim()" @click="addText">Notu kaydet</BaseButton>
        <BaseButton class="min-w-0 flex-1" variant="secondary" :loading="busy" @click="fileInput?.click()">
          <AppIcon name="image-plus" class="size-4" aria-hidden="true" /> Fotoğraf ekle
        </BaseButton>
      </div>
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        multiple
        class="sr-only"
        tabindex="-1"
        aria-hidden="true"
        @change="onFiles"
      />
      <BaseButton variant="ghost" size="sm" @click="adding = false">Kapat</BaseButton>
    </div>
  </BaseCard>
</template>
