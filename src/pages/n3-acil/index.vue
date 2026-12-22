<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import ExamCram from '@/components/ExamCram.vue'
import JpText from '@/components/JpText.vue'
import LearnedStamp from '@/components/LearnedStamp.vue'
import RevealText from '@/components/RevealText.vue'
import SiteLayout from '@/components/SiteLayout.vue'
import StudyTabs from '@/components/StudyTabs.vue'
import { usePage } from '@/lib/page'
import { toTop } from '@/lib/scroll'
import AppIcon from '@/components/AppIcon.vue'

/**
 * The last-hours N3 grammar pills, as their own section: “Çalış” keeps the
 * blocks with their mini tests, “Göz at” lists every structure on one page —
 * the pattern, its meaning, how it is used, a short N3 sentence and its reading.
 */
usePage('/n3-acil/')

const files = import.meta.glob<{ GLANCE: GlanceGroup[] }>('./glance.ts', { eager: true })
interface GlanceItem {
  g: string
  meaning: string
  use: string
  ex: string
  tr: string
}
interface GlanceGroup {
  title: string
  items: GlanceItem[]
}
const glance: GlanceGroup[] = Object.values(files)[0]?.GLANCE ?? []
const total = computed(() => glance.reduce((n, g) => n + g.items.length, 0))

/** The sentence read out in kana: readings in place of the kanji, marks dropped. */
const yomi = (s: string) => s.replace(/\{[^|}]+\|([^}]+)\}/g, '$1').replace(/\[\[|\]\]/g, '')

type Tab = 'practice' | 'read'
const tab = ref<Tab>('read')
const tabs = [
  { value: 'read' as const, label: 'Göz at' },
  { value: 'practice' as const, label: 'Çalış' },
]
watch(tab, toTop)
</script>

<template>
  <SiteLayout>
    <section class="flex items-center gap-3 py-4">
      <span class="bg-negative/10 rounded-card grid size-14 shrink-0 place-items-center" aria-hidden="true"
        ><AppIcon name="siren" class="text-negative size-8"
      /></span>
      <div class="min-w-0">
        <h1 class="text-xl leading-tight font-bold">Acil Durum · N3 Gramer Hapları</h1>
        <p class="text-ink-soft text-sm">{{ total }} gramer · her biri tek cümlede</p>
      </div>
    </section>
    <StudyTabs v-model="tab" :tabs="tabs" class="mb-4" />

    <!-- Göz at: every structure on one page -->
    <div v-if="tab === 'read'" class="learn-open learn-kids grid grid-cols-[minmax(0,1fr)] gap-5">
      <section v-for="grp in glance" :key="grp.title">
        <h2 class="text-primary mb-2 font-bold">{{ grp.title }}</h2>
        <ul class="grid gap-2">
          <li v-for="it in grp.items" :key="it.g" class="surface rounded-card grid gap-1 p-3">
            <p class="font-jp text-primary text-xl font-bold">{{ it.g }}</p>
            <p class="text-[15px]"><b>Anlam:</b> {{ it.meaning }}</p>
            <p class="text-ink-soft text-sm"><b>Kullanım:</b> <span class="font-jp">{{ it.use }}</span></p>
            <div class="bg-muted rounded-control mt-1 px-3 py-2">
              <JpText :text="it.ex" as="p" class="text-lg leading-[2.1]" />
              <p class="jp text-ink-soft text-sm" lang="ja">{{ yomi(it.ex) }}</p>
              <p class="text-sm"><RevealText :text="it.tr" /></p>
            </div>
          </li>
        </ul>
      </section>
      <p v-if="!glance.length" class="text-ink-soft">Liste hazırlanıyor.</p>
      <LearnedStamp v-if="glance.length" section-id="glance" />
    </div>

    <!-- Çalış: the blocks with their mini tests -->
    <ExamCram v-else />
  </SiteLayout>
</template>
