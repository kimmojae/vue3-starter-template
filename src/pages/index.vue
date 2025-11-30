<route lang="yaml">
meta:
  title: Home
</route>

<script setup lang="ts">
// TheWelcome component is auto-imported
</script>

<template>
  <div class="relative">
    <div class="fixed top-4 right-4 z-50">
      <ThemeToggle />
    </div>
    <main>
      <TheWelcome />
    </main>
  </div>
</template>
