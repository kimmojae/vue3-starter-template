<template>
  <div class="item mt-8 flex relative lg:mt-0 lg:py-2 lg:pl-[calc(var(--spacing-section-gap)/2)]">
    <i
      class="flex items-center justify-center w-8 h-8 text-foreground lg:absolute lg:top-[calc(50%-25px)] lg:-left-[26px] lg:border lg:border-border lg:bg-background lg:rounded-lg lg:w-[50px] lg:h-[50px]"
    >
      <slot name="icon"></slot>
    </i>
    <div class="flex-1 ml-4">
      <h3 class="text-xl font-medium mb-2 text-foreground">
        <slot name="heading"></slot>
      </h3>
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
@reference '../assets/main.css';

@media (min-width: 1024px) {
  .item:before {
    content: ' ';
    @apply border-l border-border absolute left-0 bottom-[calc(50%+25px)] h-[calc(50%-25px)];
  }

  .item:after {
    content: ' ';
    @apply border-l border-border absolute left-0 top-[calc(50%+25px)] h-[calc(50%-25px)];
  }

  .item:first-of-type:before {
    @apply hidden;
  }

  .item:last-of-type:after {
    @apply hidden;
  }
}
</style>
