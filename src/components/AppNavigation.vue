<script setup lang="ts"></script>

<template>
  <header
    class="max-h-screen leading-relaxed lg:flex lg:items-center lg:pr-[calc(var(--section-gap)/2)]"
  >
    <img
      alt="Vue logo"
      class="mx-auto mb-8 block lg:mx-0 lg:mb-0 lg:mr-8"
      src="/logo.svg"
      width="125"
      height="125"
    />

    <div class="lg:flex lg:flex-wrap lg:items-start lg:gap-8 lg:w-full">
      <HelloWorld msg="Hello Vue World" />

      <nav
        class="mt-8 w-full text-center text-xs lg:text-left lg:-ml-4 lg:text-base lg:py-4 lg:mt-4"
      >
        <RouterLink
          to="/"
          class="inline-block px-4 border-l border-border first:border-l-0 text-gray-400 transition-colors hover:text-foreground [&.router-link-exact-active]:text-accent [&.router-link-exact-active]:font-semibold"
        >
          Home
        </RouterLink>
        <RouterLink
          to="/about"
          class="inline-block px-4 border-l border-border first:border-l-0 text-gray-400 transition-colors hover:text-foreground [&.router-link-exact-active]:text-accent [&.router-link-exact-active]:font-semibold"
        >
          About
        </RouterLink>
        <RouterLink
          to="/api-test"
          class="inline-block px-4 border-l border-border first:border-l-0 text-gray-400 transition-colors hover:text-foreground [&.router-link-exact-active]:text-accent [&.router-link-exact-active]:font-semibold"
        >
          API Test
        </RouterLink>
      </nav>

      <div class="mt-4 flex justify-center">
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>
