<script setup>
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { usePortfolioStore } from '@/stores/portfolio.js'

const store = usePortfolioStore()

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="projects" class="section-dark" aria-labelledby="projects-heading">
    <div class="container-main">
      <SectionTitle
        label="Projects"
        subtitle="A selection of MEP quantity surveying projects I have delivered"
      >
        <span id="projects-heading">Featured Projects</span>
      </SectionTitle>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="(project, i) in store.projects"
          :key="project.id"
          :class="[
            'group glass rounded-2xl overflow-hidden transition-all duration-400',
            'hover:-translate-y-3 hover:shadow-2xl',
            'reveal', `reveal-delay-${i + 1}`,
          ]"
          :style="{ '--hover-shadow': 'rgba(59,130,246,0.15)' }"
        >
          <!-- Gradient banner with overlay -->
          <div :class="['h-48 bg-gradient-to-br relative overflow-hidden', project.color]">
            <!-- Animated circles -->
            <div class="absolute w-40 h-40 bg-white/10 rounded-full -top-12 -right-12 group-hover:scale-150 transition-transform duration-700 ease-out"></div>
            <div class="absolute w-28 h-28 bg-white/10 rounded-full -bottom-8 -left-8 group-hover:scale-150 transition-transform duration-700 ease-out"></div>
            <!-- Grid overlay on banner -->
            <div class="absolute inset-0 opacity-20"
              style="background-image: linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px); background-size: 20px 20px;">
            </div>
            <!-- Icon -->
            <div class="absolute inset-0 flex items-center justify-center">
              <span class="text-6xl drop-shadow-xl group-hover:scale-110 transition-transform duration-300 select-none">
                {{ project.icon }}
              </span>
            </div>
            <!-- Project number badge -->
            <div class="absolute top-3 left-3 glass px-2.5 py-1 rounded-lg text-xs font-bold text-white/80">
              #{{ String(project.id).padStart(2, '0') }}
            </div>
          </div>

          <!-- Content -->
          <div class="p-6">
            <h3 class="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
              {{ project.title }}
            </h3>
            <p class="text-slate-400 text-sm leading-relaxed mb-4">{{ project.desc }}</p>

            <!-- Feature list -->
            <ul class="space-y-1.5 mb-5">
              <li
                v-for="feat in project.features"
                :key="feat"
                class="flex items-center gap-2.5 text-sm text-slate-300"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shrink-0"
                  style="box-shadow: 0 0 6px rgba(6,182,212,0.6)">
                </span>
                {{ feat }}
              </li>
            </ul>

            <!-- Tags -->
            <div class="flex flex-wrap gap-2 pt-4 border-t border-white/5">
              <span
                v-for="tag in project.tags"
                :key="tag"
                class="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/15"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </article>
      </div>

      <!-- CTA -->
      <div class="mt-16 text-center reveal">
        <div class="inline-block glass gradient-border px-10 py-8 rounded-2xl">
          <p class="text-slate-400 mb-5 text-base">Interested in working together on your next MEP project?</p>
          <button @click="scrollToContact" class="btn-primary btn-glow">
            ✉️ Start a Conversation
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
