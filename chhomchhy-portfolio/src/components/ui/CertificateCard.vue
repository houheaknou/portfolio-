<script setup>
defineProps({
  title:  { type: String, required: true },
  issuer: { type: String, required: true },
  year:   { type: String, required: true },
  icon:   { type: String, default: '🏆' },
  color:  { type: String, default: 'from-blue-500 to-cyan-500' },
})
</script>

<template>
  <div
    class="glass p-6 rounded-2xl text-center group hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 gradient-border"
  >
    <!-- Icon -->
    <div
      :class="[
        'w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br flex items-center justify-center text-3xl mb-4',
        'group-hover:scale-110 transition-transform duration-300',
        color,
      ]"
    >
      {{ icon }}
    </div>

    <h3 class="text-sm font-bold text-white mb-1.5 text-balance leading-snug">{{ title }}</h3>
    <p class="text-blue-400 text-xs font-semibold mb-3">{{ issuer }}</p>

    <span class="inline-block px-3 py-0.5 rounded-full bg-white/8 text-slate-400 text-xs">
      {{ year }}
    </span>

    <!-- Verified badge -->
    <div class="mt-4 flex items-center justify-center gap-1.5 text-green-400 text-xs font-semibold">
      <span class="w-4 h-4 rounded-full bg-green-400/15 flex items-center justify-center text-xs">✓</span>
      Verified
    </div>
  </div>
</template>
