<script setup lang="ts">
import { PageContainer } from 'rei-kit'
import { TextShimmer } from 'rei-kit/motion'
import { computed, onMounted, ref } from 'vue'

import BrandLogo from './BrandLogo.vue'
import ThemePicker from './ThemePicker.vue'
import { usePageContext } from '@/lib/page'
import AppIcon from '@/components/AppIcon.vue'

/**
 * The site footer: who made it, the rights, the license and how to get in
 * touch, laid out like rei-kit's own footer (an icon box per link, an arrow
 * for the ones that leave the site, a round arrow back to the top).
 * `id="about"` keeps the old `/#about` links landing here. The address is
 * written out in the page; its mailto link (with a ready subject and
 * greeting) is put together only in the browser, so the prerendered HTML
 * holds no address for spam bots.
 */
const { pick, lang } = usePageContext()

const ABOUT = {
  what: [
    'Japonca öğrenme uygulaması: gramer, okuma, kanji, iş yeri ifadeleri ve JLPT hazırlığı.',
    'A Japanese learning app: grammar, reading, kanji, workplace expressions and JLPT preparation.',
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
  linkedin: ['Ramazan Doğan, LinkedIn', 'Ramazan Doğan on LinkedIn'],
  mailSubject: ['reinihongo hakkında bir sorum var', 'A question about reinihongo'],
  mailBody: [
    'Merhaba Ramazan,\n\nreinihongo sitesinden geliyorum. Bir sorum var:\n\n',
    'Hello Ramazan,\n\nI am writing from the reinihongo site. I have a question:\n\n',
  ],
  builtWith: ['ile yapıldı', 'made with'],
  legal: ['Yasal', 'Legal'],
  github: ['Kaynak ve diğer projeler', 'Source and other projects'],
  kitNote: ['Arayüz kiti', 'The UI kit'],
  site: ['Web sitesi', 'Website'],
}
const LINKS = [
  { label: 'GitHub', note: ABOUT.github, href: 'https://github.com/ramazandogna', icon: 'github' },
  { label: 'rei-kit', note: ABOUT.kitNote, href: 'https://ramazandogna.github.io/rei-kit/', icon: 'component' },
  { label: ABOUT.site, note: ['ramazandogna.com', 'ramazandogna.com'], href: 'https://ramazandogna.com', icon: 'world' },
]

const mounted = ref(false)
onMounted(() => (mounted.value = true))
const mailto = computed(() =>
  mounted.value
    ? `mailto:${['doganrmzn40', 'gmail.com'].join('@')}?subject=${encodeURIComponent(pick(ABOUT.mailSubject))}&body=${encodeURIComponent(pick(ABOUT.mailBody))}`
    : undefined,
)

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
          <AppIcon name="compare" class="size-4 shrink-0" aria-hidden="true" />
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
          <BrandLogo />
        </p>
        <p class="text-[13px] leading-relaxed">{{ pick(ABOUT.what) }}</p>
      </div>

      <!-- Links on the left, the credit on the right. -->
      <div class="sf-cols grid grid-cols-[1fr_auto_1fr] gap-4">
        <nav :aria-label="pick(ABOUT.links)">
          <h2 class="sf-title">{{ pick(ABOUT.links) }}</h2>
          <ul class="mt-3 grid gap-1.5">
            <li v-for="l in LINKS" :key="l.href">
              <a
                :href="l.href"
                target="_blank"
                rel="noopener noreferrer"
                :title="l.label === 'rei-kit' ? pick(ABOUT.kit) : undefined"
                class="sf-link focus-ring rounded-control"
              >
                <span class="sf-icon" aria-hidden="true"><AppIcon :name="l.icon" /></span>
                <span class="grid min-w-0 leading-tight">
                  <span class="sf-label flex items-center gap-1 truncate text-[13px]"
                    >{{ pick(l.label) }}<AppIcon name="arrow-up-right" class="sf-out" aria-hidden="true"
                  /></span>
                  <small class="truncate text-[11px]">{{ pick(l.note) }}</small>
                </span>
              </a>
            </li>
          </ul>
        </nav>
        <span class="sf-rule" aria-hidden="true" />
        <div class="sf-credit">
          <h2 class="sf-title">{{ pick(ABOUT.imprint) }}</h2>
          <div class="mt-3 grid gap-1 text-xs leading-snug">
            <a
              href="https://www.linkedin.com/in/ramazandogna/"
              target="_blank"
              rel="noopener noreferrer"
              class="sf-credit-link focus-ring rounded-control"
              :aria-label="pick(ABOUT.linkedin)"
            >
              <span class="sf-label text-[13px] font-bold">Ramazan Doğan</span>
              <AppIcon name="heart" class="sf-heart size-3.5 shrink-0" aria-hidden="true" />
              <AppIcon name="arrow-up-right" class="sf-out" aria-hidden="true" />
            </a>
            <a
              href="https://ramazandogna.github.io/rei-kit/"
              target="_blank"
              rel="noopener noreferrer"
              class="sf-credit-link focus-ring rounded-control"
              :title="pick(ABOUT.kit)"
            >
              <TextShimmer :duration="9" class="sf-kit font-extrabold">rei-kit</TextShimmer>
              <span>{{ pick(ABOUT.builtWith) }}</span>
              <AppIcon name="arrow-up-right" class="sf-out" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <!-- rei-kit's ten palettes in one row across the footer: a tap recolours the whole app. -->
      <ThemePicker palettes-only :lang="lang" />

      <!-- Bottom (a rule above it): the address on the left, the way back up on the right. -->
      <div class="sf-bottom flex items-end justify-between gap-4 pt-4">
        <div data-tour="contact" class="flex min-w-0 items-center gap-2.5">
          <span class="sf-icon" aria-hidden="true"><AppIcon name="mail" /></span>
          <span class="grid min-w-0 leading-tight">
            <small class="text-[11px]">{{ pick(ABOUT.contact) }}</small>
            <a :href="mailto" class="sf-label sf-mail focus-ring rounded-control font-mono text-xs"
              >doganrmzn40 [ at ] gmail [ . ] com</a
            >
          </span>
        </div>
        <button type="button" class="sf-top focus-ring rounded-control shrink-0" :aria-label="pick(ABOUT.top)" @click="toTop">
          <span class="sf-icon" aria-hidden="true"><AppIcon name="arrow-up" /></span>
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
/* A faint hairline between the links and the credit. */
.sf-rule {
  width: 1px;
  align-self: stretch;
  margin-block: 0.25rem;
  background: color-mix(in oklab, var(--color-ink) 10%, transparent);
}
/* The credit lines: a name or rei-kit, a mark, an arrow out; they lift on hover or press. */
.sf-credit-link {
  display: flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.375rem;
  transition: translate 0.35s var(--ease-out-soft);
}
.sf-kit {
  font-size: 0.9375rem;
  --shimmer-base: var(--color-primary);
  --shimmer-band: var(--color-ink);
}
.sf-credit-link:active {
  translate: 0 -2px;
}
.sf-credit-link:active .sf-out,
.sf-link:active .sf-out {
  translate: 2px -2px;
  opacity: 1;
  color: var(--color-primary);
}
.sf-mail {
  text-decoration: underline;
  text-decoration-color: color-mix(in oklab, var(--color-primary) 35%, transparent);
  text-underline-offset: 3px;
}
.sf-link:active .sf-icon,
.sf-top:active .sf-icon {
  border-color: color-mix(in oklab, var(--color-primary) 35%, var(--color-hair));
  background: color-mix(in oklab, var(--color-primary) 10%, var(--color-muted));
  color: var(--color-primary);
}
.sf-link:active .sf-label,
.sf-mail:active {
  color: var(--color-primary);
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
.sf-bottom {
  border-top: 1px solid color-mix(in oklab, var(--color-ink) 12%, transparent);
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
  .sf-credit-link:hover .sf-label,
  .sf-mail:hover,
  .sf-top:hover {
    color: var(--color-primary);
  }
  .sf-credit-link:hover {
    translate: 0 -2px;
  }
  .sf-credit-link:hover .sf-out,
  .sf-link:hover .sf-out {
    translate: 2px -2px;
    opacity: 1;
    color: var(--color-primary);
  }
  .sf-top:hover .sf-icon {
    translate: 0 -2px;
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
