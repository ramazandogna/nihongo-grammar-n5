<script setup lang="ts">
import { computed } from 'vue'
import { PALETTES, SegmentedControl, useMaterial, usePalette, type Material } from 'rei-kit'

/**
 * The app's look, the same everywhere: one of rei-kit's palettes and one of
 * three materials (soft, quiet, glass). Both are rei-kit's own refs, stored
 * and applied to <html> by the kit (main.ts sets the storage keys, index.html
 * applies them before the first paint).
 *
 * `palettesOnly` draws just the palette squares, two by two, their names as
 * tooltips and labels (the footer's narrow credit column).
 */
const { palettesOnly = false, lang = 'tr' } = defineProps<{ palettesOnly?: boolean; lang?: string }>()

const palette = usePalette()
const material = useMaterial()

const en = computed(() => lang === 'en')
const MATERIAL_OPTIONS = computed<{ value: Material; label: string }[]>(() => [
  { value: 'soft', label: en.value ? 'Soft' : 'Yumuşak' },
  { value: 'quiet', label: en.value ? 'Quiet' : 'Sade' },
  { value: 'glass', label: en.value ? 'Glass' : 'Cam' },
])
/** Brutal is in the kit but not offered: its hard edges fight the dot tiles. */
const shownMaterial = computed<Material>({
  get: () => (material.value === 'brutal' ? 'quiet' : material.value),
  set: (v) => (material.value = v),
})
</script>

<template>
  <div class="grid gap-2">
    <div v-if="!palettesOnly" class="grid gap-1.5">
      <p class="text-ink-soft text-[11px] font-semibold">{{ en ? 'Surface' : 'Yüzey' }}</p>
      <SegmentedControl v-model="shownMaterial" data-tour="surface" :options="MATERIAL_OPTIONS" />
      <p class="text-ink-soft mt-1 text-[11px] font-semibold">{{ en ? 'Colours' : 'Renkler' }}</p>
    </div>
    <div
      class="grid"
      :data-tour="palettesOnly ? undefined : 'colors'"
      :class="palettesOnly ? 'grid-cols-10 gap-1' : 'grid-cols-2 gap-1.5'"
      role="radiogroup"
      :aria-label="en ? 'Colour palette' : 'Renk paleti'"
    >
      <button
        v-for="p in PALETTES"
        :key="p.name"
        type="button"
        role="radio"
        :aria-checked="palette === p.name"
        class="pal tap tap-tint focus-ring rounded-control"
        :class="{ 'is-active': palette === p.name, 'is-square': palettesOnly }"
        :title="palettesOnly ? p.label : undefined"
        :aria-label="p.label"
        @click="palette = p.name"
      >
        <!-- The palette's four colours in a rounded square: primary, accent, positive, warning. -->
        <span class="pal-swatch tap-ico" aria-hidden="true">
          <span v-for="(c, i) in p.swatch" :key="i" :style="{ background: c }" />
        </span>
        <span v-if="!palettesOnly" class="truncate text-xs font-bold" aria-hidden="true">{{ p.label }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.pal {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.375rem 0.5rem;
  border: 1px solid var(--color-hair);
  text-align: start;
  color: var(--color-ink);
}
/* Footer: ten squares across the full width, each button a 44px-tall target;
   only the chosen one shows its frame. */
.pal.is-square {
  justify-content: center;
  padding: 0;
  border-color: transparent;
}
.pal.is-square .pal-swatch {
  width: min(100%, 2.25rem);
  height: auto;
  aspect-ratio: 1;
}
.pal.is-active {
  border-color: var(--color-primary);
  box-shadow: inset 0 0 0 1px var(--color-primary);
}
/* The chosen one stays straight; only a pointer or a press tilts a square. */
.pal.is-active:not(:hover, :active) .pal-swatch {
  rotate: 0deg;
}
.pal-swatch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  flex-shrink: 0;
  width: 1.75rem;
  height: 1.75rem;
  overflow: hidden;
  border-radius: calc(var(--radius-control) * 0.75);
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--color-ink) 12%, transparent);
  transition: rotate 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
</style>
