<script setup>
defineProps({
  variant: { type: String, default: 'primary' }, // primary | outline | ghost
  size:    { type: String, default: 'md' },       // sm | md | lg
  tag:     { type: String, default: 'button' },
  href:    { type: String, default: '' },
  download:{ type: Boolean, default: false },
  disabled:{ type: Boolean, default: false },
})
</script>

<template>
  <component
    :is="href ? 'a' : tag"
    :href="href || undefined"
    :download="download || undefined"
    :disabled="disabled || undefined"
    :class="[
      'inline-flex items-center gap-2 font-semibold rounded-xl cursor-pointer transition-all duration-250 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
      variant === 'primary' && 'btn-primary',
      variant === 'outline' && 'btn-outline',
      variant === 'ghost'   && 'bg-transparent text-blue-400 hover:bg-blue-500/10 border-0 px-0',
      size === 'sm' && 'text-sm px-4 py-2',
      size === 'lg' && 'text-lg px-8 py-4',
      disabled && 'opacity-60 pointer-events-none',
    ]"
  >
    <slot />
  </component>
</template>
