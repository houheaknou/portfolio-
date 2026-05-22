<script setup>
defineProps({
  title:    { type: String, required: true },
  desc:     { type: String, required: true },
  tags:     { type: Array,  default: () => [] },
  features: { type: Array,  default: () => [] },
  icon:     { type: String, default: '🏗️' },
  color:    { type: String, default: 'from-blue-500 to-cyan-600' },
})
</script>

<template>
  <article
    class="glass rounded-2xl overflow-hidden group hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300"
  >
    <!-- Gradient banner -->
    <div :class="['h-44 bg-gradient-to-br relative overflow-hidden flex items-center justify-center', color]">
      <!-- Decorative circles -->
      <div class="absolute w-36 h-36 bg-white/10 rounded-full -top-10 -right-10 group-hover:scale-150 transition-transform duration-700"></div>
      <div class="absolute w-24 h-24 bg-white/10 rounded-full -bottom-8 -left-8 group-hover:scale-150 transition-transform duration-700"></div>
      <span class="relative z-10 text-5xl group-hover:scale-110 transition-transform duration-300 select-none">
        {{ icon }}
      </span>
    </div>

    <!-- Content -->
    <div class="p-6">
      <h3 class="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
        {{ title }}
      </h3>
      <p class="text-slate-400 text-sm leading-relaxed mb-4">{{ desc }}</p>

      <!-- Features -->
      <ul class="space-y-1.5 mb-5">
        <li
          v-for="feat in features"
          :key="feat"
          class="flex items-center gap-2 text-sm text-slate-300"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0"></span>
          {{ feat }}
        </li>
      </ul>

      <!-- Tags -->
      <div class="flex flex-wrap gap-2">
        <span
          v-for="tag in tags"
          :key="tag"
          class="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </article>
</template>
