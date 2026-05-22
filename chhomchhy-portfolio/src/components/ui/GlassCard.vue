<script setup>
defineProps({
  hover:    { type: Boolean, default: true },
  padding:  { type: String,  default: 'p-6' },
  rounded:  { type: String,  default: 'rounded-2xl' },
})
</script>

<template>
  <div
    :class="[
      'glass',
      padding,
      rounded,
      hover && 'hover:bg-white/8 hover:-translate-y-1 transition-all duration-300',
    ]"
  >
    <slot />
  </div>
</template>
