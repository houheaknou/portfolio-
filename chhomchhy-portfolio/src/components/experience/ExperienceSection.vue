<script setup>
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { usePortfolioStore } from '@/stores/portfolio.js'

const store = usePortfolioStore()
</script>

<template>
  <section id="experience" class="section" aria-labelledby="experience-heading">
    <div class="container-main">
      <SectionTitle
        label="Experience"
        subtitle="My professional journey in MEP quantity surveying and construction"
      >
        <span id="experience-heading">Work Timeline</span>
      </SectionTitle>

      <div class="max-w-3xl mx-auto">
        <div
          v-for="(exp, i) in store.experience"
          :key="exp.year"
          :class="['relative pl-14 mb-8 reveal', `reveal-delay-${i + 1}`]"
        >
          <!-- Vertical line (hidden on last) -->
          <div
            v-if="i < store.experience.length - 1"
            class="absolute left-5 top-10 bottom-0 w-px"
            style="background: linear-gradient(to bottom, rgba(59,130,246,0.6), rgba(6,182,212,0.3), transparent)"
          ></div>

          <!-- Glowing dot -->
          <div class="absolute left-2 top-6 w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center border-2 border-[#020617] shadow-lg"
            :style="{ boxShadow: '0 0 16px rgba(59,130,246,0.6), 0 0 32px rgba(59,130,246,0.2)' }">
            <div class="w-2 h-2 rounded-full bg-white"></div>
          </div>

          <!-- Card -->
          <div class="group glass glass-hover rounded-2xl p-6 border border-white/5 hover:border-blue-500/25 transition-all duration-300">

            <!-- Year badge -->
            <div class="flex flex-wrap items-center gap-3 mb-4">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/12 border border-blue-500/20 text-blue-400 text-xs font-bold">
                📅 {{ exp.year }}
              </span>
              <span v-if="exp.location" class="text-slate-500 text-xs flex items-center gap-1">
                📍 {{ exp.location }}
              </span>
            </div>

            <!-- Role & company -->
            <h3 class="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors duration-300">
              {{ exp.role }}
            </h3>
            <p class="text-sky-400 text-sm font-semibold mb-4">🏢 {{ exp.company }}</p>

            <!-- Description -->
            <p class="text-slate-400 text-sm leading-relaxed mb-5">{{ exp.desc }}</p>

            <!-- Achievements -->
            <div class="space-y-2 mb-5">
              <div
                v-for="item in exp.achievements"
                :key="item"
                class="flex items-start gap-2.5 text-sm text-slate-300"
              >
                <span class="w-5 h-5 rounded-full bg-green-500/15 border border-green-500/25 flex items-center justify-center text-green-400 text-xs shrink-0 mt-0.5">✓</span>
                {{ item }}
              </div>
            </div>

            <!-- Tags -->
            <div class="flex flex-wrap gap-2 pt-4 border-t border-white/5">
              <span
                v-for="tag in exp.tags"
                :key="tag"
                class="px-2.5 py-1 rounded-lg bg-white/5 text-slate-300 text-xs border border-white/8"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
