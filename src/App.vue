<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router'

import { installNavDirection, navDir } from '@/lib/nav-direction'

installNavDirection(useRouter())
</script>

<template>
  <!-- Pages slide in the way the navigation went (main.css `route-*`); both
       pages share one grid cell while they cross. Nothing on the first,
       prerendered paint. -->
  <div class="route-stage">
    <RouterView v-slot="{ Component, route }">
      <Transition :name="`route-${navDir}`" :appear="false">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </div>
</template>
