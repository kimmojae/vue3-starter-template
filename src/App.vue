<script setup lang="ts">
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
import { useDark } from '@vueuse/core'

useDark()

const isDev = import.meta.env.DEV
</script>

<template>
  <RouterView />
  <VueQueryDevtools v-if="isDev" />
</template>
