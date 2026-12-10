<script setup lang="ts">
import { PageContainer } from 'rei-kit'
import { Mail, Scale } from 'lucide-vue-next'

import BrandMark from './BrandMark.vue'
import { usePageContext } from '@/lib/page'

/**
 * The site footer: who made it, the rights, the license and how to get in
 * touch. `id="about"` keeps the old `/#about` links landing here. The address
 * is written out, not linked, so it is not harvested by spam bots.
 */
const { pick } = usePageContext()

const ABOUT = {
  what: [
    'Ramazan Doğan’ın Japonca çalışmak için hazırladığı kişisel site: gramer, okuma, kanji, iş yeri ifadeleri ve JLPT hazırlığı.',
    'A personal site Ramazan Doğan made to study Japanese: grammar, reading, kanji, workplace expressions and JLPT preparation.',
  ],
  rights: ['Tüm hakları saklıdır.', 'All rights reserved.'],
  short: [
    'Kod, metin ve veriler lisanslıdır; yazılı izinsiz kopyalanamaz ve paylaşılamaz.',
    'Code, texts and data are licensed; they may not be copied or shared without written permission.',
  ],
  licenseLabel: ['Lisans metni', 'License text'],
  license: [
    'Bu sitenin kodu, metinleri, açıklamaları ve verileri lisanslıdır. Yazılı izin olmadan kopyalanması, paylaşılması, çoğaltılması veya yayılması yasaktır; izinsiz paylaşım ve yayma telif hakkı ihlalidir ve suçtur.',
    'The code, texts, explanations and data of this site are licensed. Copying, sharing, reproducing or distributing them without written permission is prohibited; unauthorized sharing and distribution is copyright infringement and a crime.',
  ],
  kit: [
    'Ramazan Doğan’ın geliştirdiği ve lisansladığı rei-kit arayüz kiti ile yapıldı.',
    'Built with rei-kit, the UI kit created and licensed by Ramazan Doğan.',
  ],
  contact: ['Sorular ve izin talepleri için:', 'For questions and permission requests:'],
  top: ['Başa dön', 'Back to top'],
}

function toTop() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })
}

const LINK = 'focus-ring hover:text-ink rounded-control inline-flex min-h-11 items-center px-2'
</script>

<template>
  <footer id="about" class="border-hair mt-8 scroll-mt-16 border-t pb-[env(safe-area-inset-bottom)]">
    <PageContainer width="reading" class="text-ink-soft grid gap-4 py-8 text-sm">
      <div class="grid gap-2">
        <p class="flex items-center gap-2.5">
          <BrandMark :size="28" class="text-primary" />
          <span class="brand-word text-ink font-bold" lang="en">REINIHONGO</span>
          <span class="font-jp text-primary" lang="ja">日本語</span>
        </p>
        <p class="text-[13px] leading-relaxed">{{ pick(ABOUT.what) }}</p>
      </div>

      <div class="bg-muted rounded-control grid gap-1.5 p-3">
        <p class="text-ink flex items-center gap-1.5 font-bold">
          <Scale class="size-4 shrink-0" aria-hidden="true" />© 2026 Ramazan Doğan · {{ pick(ABOUT.rights) }}
        </p>
        <p class="leading-relaxed">{{ pick(ABOUT.short) }}</p>
        <details>
          <summary class="focus-ring rounded-control hover:text-ink inline-flex min-h-11 cursor-pointer items-center">
            {{ pick(ABOUT.licenseLabel) }}
          </summary>
          <p class="leading-relaxed">{{ pick(ABOUT.license) }}</p>
        </details>
      </div>

      <p class="flex flex-wrap items-center gap-x-2 gap-y-1">
        <Mail class="size-4 shrink-0" aria-hidden="true" />
        <span>{{ pick(ABOUT.contact) }}</span>
        <span class="text-ink font-mono font-semibold select-all">doganrmzn40 [ at ] gmail [ . ] com</span>
      </p>

      <nav class="border-hair -mx-2 flex flex-wrap items-center border-t pt-3" aria-label="footer">
        <a href="https://github.com/ramazandogna" target="_blank" rel="noopener noreferrer" :class="LINK">GitHub</a>
        <span aria-hidden="true">·</span>
        <a
          href="https://ramazandogna.github.io/rei-kit/"
          target="_blank"
          rel="noopener noreferrer"
          :title="pick(ABOUT.kit)"
          :class="LINK"
          >rei-kit</a
        >
        <span aria-hidden="true">·</span>
        <button type="button" :class="LINK" @click="toTop">{{ pick(ABOUT.top) }}</button>
      </nav>
    </PageContainer>
  </footer>
</template>
