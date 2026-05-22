<script setup>
defineProps({
  year:         { type: String, required: true },
  role:         { type: String, required: true },
  company:      { type: String, required: true },
  location:     { type: String, default: '' },
  desc:         { type: String, required: true },
  achievements: { type: Array,  default: () => [] },
  tags:         { type: Array,  default: () => [] },
  isLast:       { type: Boolean, default: false },
})
</script>

<template>
  <div class="relative pl-16">
    <!-- Vertical connector line (hidden on last item) -->
    <div
      v-if="!isLast"
      class="absolute left-5 top-10 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-400 to-transparent"
    ></div>

    <!-- Timeline dot -->
    <div class="absolute left-2.5 top-6 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 border-2 border-slate-900 flex items-center justify-center shadow-lg shadow-blue-500/30">
      <div class="w-2 h-2 rounded-full bg-white"></div>
    </div>

    <!-- Card -->
    <GlassCard padding="p-6" class="group hover:bg-white/8 mb-8">
      <!-- Year badge -->
      <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 text-blue-400 text-xs font-bold mb-4">
        <span>📅</span> {{ year }}
      </div>

      <!-- Role & Company -->
      <h3 class="text-lg font-bold text-white mb-0.5 group-hover:text-blue-400 transition-colors duration-300">
        {{ role }}
      </h3>
      <div class="flex flex-wrap items-center gap-3 mb-4">
        <p class="text-sky-400 text-sm font-semibold">🏢 {{ company }}</p>
        <p v-if="location" class="text-slate-500 text-sm">📍 {{ location }}</p>
      </div>

      <p class="text-slate-400 text-sm leading-relaxed mb-4">{{ desc }}</p>

      <!-- Achievements -->
      <ul v-if="achievements.length" class="space-y-1.5 mb-4">
        <li
          v-for="item in achievements"
          :key="item"
          class="flex items-start gap-2 text-sm text-slate-300"
        >
          <span class="text-green-400 mt-0.5 flex-shrink-0">✓</span>
          {{ item }}
        </li>
      </ul>

      <!-- Tags -->
      <div class="flex flex-wrap gap-2">
        <span
          v-for="tag in tags"
          :key="tag"
          class="px-2.5 py-1 rounded-lg bg-white/5 text-slate-300 text-xs border border-white/8"
        >
          {{ tag }}
        </span>
      </div>
    </GlassCard>
  </div>
</template>

<script>
// Self-import GlassCard for convenience within this component
import GlassCard from './GlassCard.vue'
export default { components: { GlassCard } }
</script>
