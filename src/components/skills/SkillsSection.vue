<script setup>
import { onMounted, ref } from 'vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { usePortfolioStore } from '@/stores/portfolio.js'

const store = usePortfolioStore()
const animated = ref(false)

const extraTools = [
  'AutoCAD 2D/3D', 'Quantity Surveying', 'BIM Coordination', 'Value Engineering',
  'Contract Administration', 'Site Measurement', 'Material Scheduling', 'Risk Analysis',
  'NRM2 Standards', 'SMACNA Standards',
]

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => { if (entries[0].isIntersecting) { animated.value = true; io.disconnect() } },
    { threshold: 0.2 },
  )
  const el = document.getElementById('skills')
  if (el) io.observe(el)
})
</script>

<template>
  <section id="skills" class="section-dark" aria-labelledby="skills-heading">
    <div class="container-main">
      <SectionTitle
        label="Skills"
        subtitle="Technical expertise and software proficiency across all MEP disciplines"
      >
        <span id="skills-heading">My Expertise</span>
      </SectionTitle>

      <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div
          v-for="(group, gi) in store.skills"
          :key="group.category"
          :class="[
            'glass glass-hover gradient-border-glow rounded-2xl p-6 transition-all duration-300 reveal',
            `reveal-delay-${gi + 1}`,
          ]"
        >
          <!-- Category header -->
          <div class="flex items-center gap-3 mb-6">
            <div
              :class="[
                'w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl shrink-0 shadow-lg',
                group.accentClass,
              ]"
            >
              {{ group.icon }}
            </div>
            <h3 class="text-sm font-bold text-white leading-snug">{{ group.category }}</h3>
          </div>

          <!-- Skill bars -->
          <div class="space-y-3">
            <div v-for="(skill, si) in group.items" :key="skill.name">
              <div class="flex justify-between items-center mb-1.5">
                <span class="text-sm font-medium text-slate-300">{{ skill.name }}</span>
                <span class="text-xs font-bold text-cyan-400">{{ skill.level }}%</span>
              </div>
              <div class="h-1.5 rounded-full bg-white/6 overflow-hidden relative">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 relative overflow-visible transition-all duration-1000 ease-out"
                  :style="{
                    width: animated ? skill.level + '%' : '0%',
                    transitionDelay: `${(gi * 100) + (si * 60)}ms`,
                    boxShadow: animated ? '0 0 10px rgba(6,182,212,0.6)' : 'none',
                  }"
                >
                  <!-- Glowing tip -->
                  <span
                    class="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-lg"
                    :style="{ boxShadow: '0 0 8px rgba(6,182,212,1), 0 0 16px rgba(6,182,212,0.5)' }"
                  ></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Extra tools / badges -->
      <div class="mt-14 reveal">
        <p class="text-center text-slate-600 text-xs mb-6 uppercase tracking-[0.25em] font-semibold">
          Also experienced with
        </p>
        <div class="flex flex-wrap justify-center gap-2.5">
          <span
            v-for="tool in extraTools"
            :key="tool"
            class="glass px-4 py-2 rounded-full text-sm text-slate-400 font-medium
                   hover:text-blue-400 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10
                   transition-all duration-200 cursor-default border border-transparent"
          >
            {{ tool }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
