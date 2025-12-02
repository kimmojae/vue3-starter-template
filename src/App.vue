<script setup lang="ts">
import AppNavigation from '@/components/AppNavigation.vue'
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
import { useDark } from '@vueuse/core'

useDark()

const isDev = import.meta.env.DEV
</script>

<template>
  <AppNavigation />
  <RouterView />
  <VueQueryDevtools v-if="isDev" />
</template>
