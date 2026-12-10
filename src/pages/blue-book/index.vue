<script setup lang="ts">
import SiteLayout from '@/components/SiteLayout.vue'
import CoursePage from '@/components/textbook/CoursePage.vue'
import { usePage } from '@/lib/page'
import { LESSONS } from './data'

usePage('/blue-book/')
</script>

<template>
  <SiteLayout>
    <CoursePage
      :lessons="LESSONS"
      units
      hero="青い本"
      lead="Okuldaki mavi kitap · できる日本語 中級 · önce 課’ı, sonra dersi seç"
    />
  </SiteLayout>
</template>
