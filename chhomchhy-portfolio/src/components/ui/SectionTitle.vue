<script setup>
defineProps({
  tag:      { type: String,  default: 'h2' },
  label:    { type: String,  required: true },
  subtitle: { type: String,  default: '' },
  center:   { type: Boolean, default: true },
})
</script>

<template>
  <div :class="['mb-16 reveal', center ? 'text-center' : '']">
    <!-- Label pill -->
    <div
      :class="[
        'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5',
        'glass border border-blue-500/20 text-blue-400',
      ]"
    >
      <span class="w-1.5 h-1.5 rounded-full bg-blue-400 inline-block" style="box-shadow: 0 0 6px rgba(59,130,246,0.8)"></span>
      {{ label }}
    </div>

    <!-- Main heading -->
    <component
      :is="tag"
      class="font-extrabold text-white text-balance leading-tight mb-4"
      style="font-size: clamp(2rem, 5vw, 3rem);"
    >
      <slot />
    </component>

    <!-- Subtitle -->
    <p v-if="subtitle" :class="['text-slate-400 text-base sm:text-lg leading-relaxed', center ? 'max-w-2xl mx-auto' : 'max-w-xl']">
      {{ subtitle }}
    </p>

    <!-- Gradient accent line -->
    <div
      :class="['mt-6 h-px w-24 rounded-full', center ? 'mx-auto' : '']"
      style="background: linear-gradient(90deg, #3b82f6, #06b6d4, transparent)"
    ></div>
  </div>
</template>
