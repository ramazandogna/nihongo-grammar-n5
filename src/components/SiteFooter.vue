<script setup lang="ts">
import { PageContainer } from 'rei-kit'
import { TextShimmer } from 'rei-kit/motion'
import { ArrowUp, ArrowUpRight, Component, Github, Globe, Heart, Mail, Scale } from 'lucide-vue-next'

import BrandLogo from './BrandLogo.vue'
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
  reach: ['İletişim', 'Contact'],
  imprint: ['Künye', 'Credits'],
  made: ['Tasarlayan ve geliştiren', 'Designed and built by'],
  builtWith: ['ile yapıldı', 'made with'],
  legal: ['Yasal', 'Legal'],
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
  <footer id="about" class="mt-10 scroll-mt-16">
    <!-- Legal: its own band, right above the footer, set apart from it. -->
    <section class="sf-legal" :aria-label="pick(ABOUT.legal)">
      <PageContainer width="reading" class="text-ink-soft grid gap-1.5 py-5 text-xs">
        <p class="text-ink flex items-center gap-2 text-[13px] font-bold">
          <Scale class="size-4 shrink-0" aria-hidden="true" />
          <span>© 2026 Ramazan Doğan · {{ pick(ABOUT.rights) }}</span>
        </p>
        <p class="leading-relaxed">{{ pick(ABOUT.short) }}</p>
        <details class="sf-details">
          <summary class="focus-ring rounded-control inline-flex min-h-11 cursor-pointer items-center gap-1 font-semibold">
            {{ pick(ABOUT.licenseLabel) }}
          </summary>
          <p class="leading-relaxed">{{ pick(ABOUT.license) }}</p>
        </details>
      </PageContainer>
    </section>
    <div class="sf">
    <PageContainer width="reading" class="text-ink-soft grid gap-8 pt-10 pb-6 text-sm">
      <!-- Brand -->
      <div class="grid gap-2">
        <p class="sf-brand text-ink">
          <BrandLogo wave />
        </p>
        <p class="text-[13px] leading-relaxed">{{ pick(ABOUT.what) }}</p>
      </div>

      <!-- Links on the left, the credit on the right. -->
      <div class="grid grid-cols-2 gap-4">
        <nav :aria-label="pick(ABOUT.links)">
          <h2 class="sf-title">{{ pick(ABOUT.links) }}</h2>
          <ul class="mt-3 grid gap-1.5">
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
                  <span class="sf-label flex items-center gap-1 truncate text-[13px]"
                    >{{ l.label }}<ArrowUpRight class="sf-out" aria-hidden="true"
                  /></span>
                  <small class="truncate text-[11px]">{{ pick(l.note) }}</small>
                </span>
              </a>
            </li>
          </ul>
        </nav>
        <div class="sf-credit">
          <h2 class="sf-title">{{ pick(ABOUT.imprint) }}</h2>
          <div class="mt-3 grid gap-2 text-xs leading-snug">
            <p class="flex items-center gap-1.5">
              <Heart class="sf-heart size-3.5 shrink-0" aria-hidden="true" />{{ pick(ABOUT.made) }}
            </p>
            <p class="text-ink text-[13px] font-bold">Ramazan Doğan</p>
            <p class="flex flex-wrap items-center gap-x-1">
              <a
                href="https://ramazandogna.github.io/rei-kit/"
                target="_blank"
                rel="noopener noreferrer"
                class="sf-kit focus-ring rounded-control"
                :title="pick(ABOUT.kit)"
                ><TextShimmer :duration="9" class="font-extrabold">rei-kit</TextShimmer></a
              >
              {{ pick(ABOUT.builtWith) }}
            </p>
          </div>
        </div>
      </div>

      <!-- Bottom: the address on the left, the way back up on the right. -->
      <div class="sf-bottom flex items-end justify-between gap-4 pt-4">
        <div class="flex min-w-0 items-center gap-2.5">
          <span class="sf-icon" aria-hidden="true"><Mail /></span>
          <span class="grid min-w-0 leading-tight">
            <small class="text-[11px]">{{ pick(ABOUT.contact) }}</small>
            <span class="sf-label font-mono text-xs select-all">doganrmzn40 [ at ] gmail [ . ] com</span>
          </span>
        </div>
        <button type="button" class="sf-top focus-ring rounded-control shrink-0" :aria-label="pick(ABOUT.top)" @click="toTop">
          <span class="sf-icon" aria-hidden="true"><ArrowUp /></span>
        </button>
      </div>
    </PageContainer>
    </div>
  </footer>
</template>

<style scoped>
.sf {
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid var(--color-hair);
  background: linear-gradient(
    to bottom,
    color-mix(in oklab, var(--color-primary) 5%, var(--color-canvas, var(--color-bg))),
    color-mix(in oklab, var(--color-accent) 7%, var(--color-canvas, var(--color-bg)))
  );
}
.sf-heart {
  color: var(--color-negative);
}
/* rei-kit in the credit: a slow band runs through it, it lifts on hover/press. */
.sf-kit {
  display: inline-block;
  font-size: 0.9375rem;
  transition: translate 0.35s var(--ease-out-soft);
}
.sf-kit :deep(.rk-shimmer) {
  --shimmer-base: var(--color-primary);
  --shimmer-band: var(--color-ink);
}
.sf-kit:hover,
.sf-kit:active {
  translate: 0 -2px;
}
@media (prefers-reduced-motion: no-preference) {
  .sf-heart {
    animation: sf-beat 2.4s ease-in-out infinite;
  }
}
@keyframes sf-beat {
  0%,
  60%,
  100% {
    scale: 1;
  }
  68% {
    scale: 1.25;
  }
  76% {
    scale: 1;
  }
  84% {
    scale: 1.15;
  }
}
.sf-title {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-ink);
}
.sf-link {
  display: flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.625rem;
}
.sf-label {
  color: var(--color-ink);
  font-weight: 600;
  transition: color 0.35s var(--ease-out-soft);
}
/* The same rounded plate as the header's icon buttons. */
.sf-icon {
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  flex: none;
  place-items: center;
  border: 1px solid var(--color-hair);
  border-radius: var(--radius-control);
  background: color-mix(in oklab, var(--color-muted) 70%, transparent);
  color: var(--color-ink-soft);
  transition:
    color 0.35s var(--ease-out-soft),
    border-color 0.35s var(--ease-out-soft),
    background-color 0.35s var(--ease-out-soft),
    translate 0.35s var(--ease-out-soft);
}
.sf-icon :deep(svg) {
  width: 1rem;
  height: 1rem;
}
.sf-out {
  width: 0.75rem;
  height: 0.75rem;
  flex: none;
  opacity: 0.5;
}
/* The shimmer fills the letters with a clipped background: a roomy line
   box, so nothing below the baseline is cut off. */
.sf-brand {
  /* The same logo as the header, one step larger: never the mark bigger than the word. */
  --logo-h: 26px;
  /* The letters are carved apart in the footer's own ground (BrandLogo). */
  --logo-cut: color-mix(in oklab, var(--color-primary) 5%, var(--color-canvas, var(--color-bg)));
}
.sf-brand :deep(.brand-logo) {
  --logo-h: inherit;
}
.sf-inline {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: color-mix(in oklab, var(--color-primary) 35%, transparent);
  text-underline-offset: 3px;
  transition:
    text-underline-offset 0.35s var(--ease-out-soft),
    text-decoration-color 0.35s var(--ease-out-soft);
}
.sf-bottom {
  border-top: 1px solid var(--color-hair);
}
.sf-top {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.5rem;
  padding-inline: 0;
  font-size: 0.8125rem;
  font-weight: 600;
  transition: color 0.35s var(--ease-out-soft);
}
.sf-legal {
  border-block: 1px dashed color-mix(in oklab, var(--color-ink) 18%, transparent);
  background: color-mix(in oklab, var(--color-ink) 5%, var(--color-muted));
}
.sf-details summary::after {
  content: '+';
  font-weight: 700;
  transition: rotate 0.35s var(--ease-out-soft);
}
.sf-details[open] summary::after {
  rotate: 45deg;
}
@media (hover: hover) {
  .sf-link:hover .sf-icon,
  .sf-top:hover .sf-icon {
    border-color: color-mix(in oklab, var(--color-primary) 35%, var(--color-hair));
    background: color-mix(in oklab, var(--color-primary) 10%, var(--color-muted));
    color: var(--color-primary);
  }
  .sf-link:hover .sf-label,
  .sf-top:hover {
    color: var(--color-primary);
  }
  .sf-link:hover .sf-out {
    translate: 2px -2px;
    opacity: 1;
    color: var(--color-primary);
  }
  .sf-top:hover .sf-icon {
    translate: 0 -2px;
  }
  .sf-inline:hover {
    text-underline-offset: 5px;
    text-decoration-color: var(--color-primary);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .sf-out {
    transition:
      translate 0.35s var(--ease-out-soft),
      opacity 0.35s var(--ease-out-soft);
  }
}
</style>
