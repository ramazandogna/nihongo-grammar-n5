<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import { usePageContext } from '@/lib/page'
import { learnedKey, logLearnedOnce } from '@/lib/learned'
import { requestSync } from '@/lib/sync'
import StampToggle from './StampToggle.vue'

/**
 * The "I learned this section" seal at the end of a section's learning
 * content. The mark lives in `nihongo-learned:<page path>:<section id>`; the
 * first tick of a section on a day writes a 'learned' session to the study
 * diary, so it counts on the calendar. Unticking only clears the mark.
 */
const props = defineProps<{ sectionId: string; label?: string }>()

function pageInfo() {
  try {
    const c = usePageContext()
    return { path: c.page.path, en: computed(() => c.lang.value !== 'tr') }
  } catch {
    return { path: useRoute().path, en: computed(() => false) }
  }
}
const { path, en } = pageInfo()
const label = computed(() => props.label ?? (en.value ? 'I learned this section' : 'Bu bölümü öğrendim'))
const sectionId = computed(() => props.sectionId)
// The same stamp can be reused as the reader moves between sections.
const key = computed(() => learnedKey(path, sectionId.value))

const learned = ref(false)
function read() {
  try {
    learned.value = localStorage.getItem(key.value) === '1'
  } catch {
    learned.value = false // No storage: starts unticked.
  }
}
onMounted(read)
watch(key, read)

function toggle() {
  const on = !learned.value
  learned.value = on
  try {
    if (on) localStorage.setItem(key.value, '1')
    else localStorage.removeItem(key.value)
    requestSync()
  } catch {
    // No storage: the tick lasts for this visit.
  }
  if (on) logLearnedOnce(key.value)
}
</script>

<template>
  <div class="border-hair mt-6 flex justify-end border-t border-dashed pt-3">
    <StampToggle :checked="learned" :label="label" @toggle="toggle" />
  </div>
</template>
