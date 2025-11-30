<script setup lang="ts">
import { useDark } from '@vueuse/core'
// Initialize dark mode with VueUse
// This will automatically:
// - Detect system preference
// - Add/remove 'dark' class on <html>
// - Save user preference to localStorage
useDark()
</script>

<template>
  <RouterView />
</template>
