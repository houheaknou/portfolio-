<script setup>
defineProps({
  href:  { type: String, required: true },
  label: { type: String, required: true },
  icon:  { type: String, required: true },
  size:  { type: String, default: 'md' },
})
</script>

<template>
  <a
    :href="href"
    :aria-label="label"
    target="_blank"
    rel="noopener noreferrer"
    :class="[
      'glass flex items-center justify-center rounded-xl transition-all duration-250',
      'hover:bg-white/8 hover:scale-110 hover:border-blue-500/30',
      'border border-transparent',
      size === 'sm' && 'w-8 h-8 text-base',
      size === 'md' && 'w-11 h-11 text-xl',
      size === 'lg' && 'w-14 h-14 text-2xl',
    ]"
  >
    {{ icon }}
  </a>
</template>
