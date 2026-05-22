<script setup>
defineProps({
  icon:     { type: String, required: true },
  title:    { type: String, required: true },
  desc:     { type: String, required: true },
  gradient: { type: String, default: 'from-blue-500/15 to-cyan-500/15' },
  iconBg:   { type: String, default: 'from-blue-500 to-cyan-500' },
})
</script>

<template>
  <article
    :class="[
      'group glass p-7 rounded-2xl cursor-default transition-all duration-300',
      'hover:bg-white/8 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10',
    ]"
  >
    <!-- Icon -->
    <div
      :class="[
        'w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5',
        'bg-gradient-to-br transition-transform duration-300 group-hover:scale-110',
        iconBg,
      ]"
    >
      {{ icon }}
    </div>

    <h3 class="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
      {{ title }}
    </h3>

    <p class="text-slate-400 text-sm leading-relaxed">{{ desc }}</p>

    <!-- Hover arrow -->
    <div class="mt-5 flex items-center gap-1.5 text-blue-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
      Learn more
      <span class="text-base">→</span>
    </div>
  </article>
</template>
