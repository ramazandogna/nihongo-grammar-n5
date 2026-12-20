<script setup lang="ts">
import { PageContainer } from 'rei-kit'
import { TextShimmer } from 'rei-kit/motion'
import { ArrowUp, ArrowUpRight, Component, Github, Globe, Mail, Scale } from 'lucide-vue-next'

import BrandMark from './BrandMark.vue'
import { usePageContext } from '@/lib/page'

/**
 * The site footer: who made it, the rights, the license and how to get in
 * touch, laid out like rei-kit's own footer (an icon box per link, an arrow
 * for the ones that leave the site, a round arrow back to the top).
 * `id="about"` keeps the old `/#about` links landing here. The address is
 * written out, not linked, so it is not harvested by spam bots.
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
  links: ['Bağlantılar', 'Links'],
  github: ['Kaynak ve diğer projeler', 'Source and other projects'],
  kitNote: ['Arayüz kiti', 'The UI kit'],
  portfolio: ['Yapımcının sitesi', 'The maker’s site'],
}
const LINKS = [
  { label: 'GitHub', note: ABOUT.github, href: 'https://github.com/ramazandogna', icon: Github },
  { label: 'rei-kit', note: ABOUT.kitNote, href: 'https://ramazandogna.github.io/rei-kit/', icon: Component },
  { label: 'ramazandogna.com', note: ABOUT.portfolio, href: 'https://ramazandogna.com', icon: Globe },
]

function toTop() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer id="about" class="border-hair mt-8 scroll-mt-16 border-t pb-[env(safe-area-inset-bottom)]">
    <PageContainer width="reading" class="text-ink-soft grid gap-6 py-8 text-sm">
      <div class="grid gap-2">
        <p class="flex items-center gap-2.5">
          <BrandMark :size="28" class="text-primary" />
          <TextShimmer class="brand-word font-bold" :duration="3.5" lang="en">REINIHONGO</TextShimmer>
          <span class="font-jp text-primary" lang="ja">日本語</span>
        </p>
        <p class="text-[13px] leading-relaxed">{{ pick(ABOUT.what) }}</p>
      </div>

      <nav :aria-label="pick(ABOUT.links)">
        <h2 class="text-ink text-xs font-semibold tracking-wider uppercase">{{ pick(ABOUT.links) }}</h2>
        <ul class="mt-3 grid gap-2">
          <li v-for="l in LINKS" :key="l.label">
            <a
              :href="l.href"
              target="_blank"
              rel="noopener noreferrer"
              :title="l.label === 'rei-kit' ? pick(ABOUT.kit) : undefined"
              class="sf-link focus-ring rounded-control"
            >
              <span class="sf-icon" aria-hidden="true"><component :is="l.icon" /></span>
              <span class="grid min-w-0 leading-tight">
                <span class="text-ink font-semibold">{{ l.label }}</span>
                <small class="text-xs">{{ pick(l.note) }}</small>
              </span>
              <ArrowUpRight class="sf-out" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>

      <p class="flex items-center gap-2.5">
        <span class="sf-icon" aria-hidden="true"><Mail /></span>
        <span class="grid min-w-0 leading-tight">
          <span class="text-xs">{{ pick(ABOUT.contact) }}</span>
          <span class="text-ink font-mono font-semibold select-all">doganrmzn40 [ at ] gmail [ . ] com</span>
        </span>
      </p>

      <div class="bg-muted rounded-control grid gap-1.5 p-3">
        <p class="text-ink flex items-center gap-2 font-bold">
          <span class="sf-icon" aria-hidden="true"><Scale /></span>© 2026 Ramazan Doğan · {{ pick(ABOUT.rights) }}
        </p>
        <p class="leading-relaxed">{{ pick(ABOUT.short) }}</p>
        <details>
          <summary class="focus-ring rounded-control hover:text-ink inline-flex min-h-11 cursor-pointer items-center">
            {{ pick(ABOUT.licenseLabel) }}
          </summary>
          <p class="leading-relaxed">{{ pick(ABOUT.license) }}</p>
        </details>
      </div>

      <div class="border-hair flex items-center justify-end border-t pt-3">
        <button type="button" class="sf-top focus-ring rounded-control" @click="toTop">
          {{ pick(ABOUT.top) }}
          <ArrowUp class="sf-top-icon" aria-hidden="true" />
        </button>
      </div>
    </PageContainer>
  </footer>
</template>

<style scoped>
/* rei-kit's footer links: a small bordered box per icon, an arrow out. */
.sf-link {
  display: flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.75rem;
  transition: color var(--motion-fast, 0.15s) ease;
}
.sf-icon {
  display: grid;
  width: 2rem;
  height: 2rem;
  flex: none;
  place-items: center;
  border: 1px solid var(--color-hair);
  border-radius: var(--radius-cell, 8px);
  background: var(--color-surface);
  color: var(--color-ink-soft);
  transition:
    color var(--motion-fast, 0.15s) ease,
    border-color var(--motion-fast, 0.15s) ease;
}
.sf-icon :deep(svg) {
  width: 1rem;
  height: 1rem;
}
.sf-out {
  width: 0.875rem;
  height: 0.875rem;
  margin-inline-start: auto;
  flex: none;
  opacity: 0.6;
  transition:
    translate var(--motion-fast, 0.15s) ease,
    opacity var(--motion-fast, 0.15s) ease;
}
.sf-link:hover .sf-icon {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.sf-link:hover .sf-out {
  translate: 2px -2px;
  opacity: 1;
}
.sf-top {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.5rem;
  padding-inline: 0.5rem 0.25rem;
  font-weight: 500;
}
.sf-top-icon {
  width: 1.75rem;
  height: 1.75rem;
  padding: 0.375rem;
  border: 1px solid var(--color-hair);
  border-radius: 999px;
  background: var(--color-surface);
  transition:
    translate var(--motion-fast, 0.15s) ease,
    border-color var(--motion-fast, 0.15s) ease,
    color var(--motion-fast, 0.15s) ease;
}
.sf-top:hover {
  color: var(--color-ink);
}
.sf-top:hover .sf-top-icon {
  translate: 0 -2px;
  border-color: var(--color-primary);
  color: var(--color-primary);
}
</style>
