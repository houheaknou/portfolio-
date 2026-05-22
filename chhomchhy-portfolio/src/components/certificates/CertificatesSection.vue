<script setup>
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { usePortfolioStore } from '@/stores/portfolio.js'

const store = usePortfolioStore()
</script>

<template>
  <section id="certificates" class="section-dark" aria-labelledby="certificates-heading">
    <div class="container-main">
      <SectionTitle
        label="Certifications"
        subtitle="Professional credentials validating my MEP and construction expertise"
      >
        <span id="certificates-heading">My Certifications</span>
      </SectionTitle>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="(cert, i) in store.certificates"
          :key="cert.title"
          :class="[
            'group relative glass rounded-2xl p-7 text-center overflow-hidden',
            'transition-all duration-400 hover:-translate-y-3',
            'reveal', `reveal-delay-${i + 1}`,
          ]"
        >
          <!-- Gradient glow on hover -->
          <div
            :class="['absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 bg-gradient-to-br', cert.color]"
            style="opacity: 0; --tw-gradient-from: transparent"
          >
            <div :class="['absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-400', `bg-gradient-to-br ${cert.color}`]" style="opacity:0.06"></div>
          </div>

          <!-- Gradient border glow -->
          <div class="absolute inset-0 rounded-2xl border border-white/8 group-hover:border-blue-500/30 transition-colors duration-400"
            style="box-shadow: 0 0 0 0 transparent; transition: box-shadow 0.4s ease, border-color 0.4s ease;"
            :style="{ '--glow-color': 'rgba(59,130,246,0.15)' }">
          </div>

          <!-- Shimmer sweep on hover -->
          <div class="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <div class="absolute -top-full -left-full w-full h-full bg-gradient-to-br from-transparent via-white/3 to-transparent rotate-12 group-hover:translate-x-[200%] group-hover:translate-y-[200%] transition-transform duration-700"></div>
          </div>

          <!-- Content -->
          <div class="relative z-10">
            <!-- Icon -->
            <div
              :class="[
                'w-18 h-18 mx-auto rounded-2xl bg-gradient-to-br flex items-center justify-center text-4xl mb-5 shadow-xl',
                'transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl',
                cert.color,
              ]"
              style="width:4.5rem; height:4.5rem;"
            >
              {{ cert.icon }}
            </div>

            <h3 class="text-sm font-bold text-white mb-2 leading-snug text-balance">{{ cert.title }}</h3>
            <p class="text-blue-400 text-xs font-bold mb-3 uppercase tracking-wide">{{ cert.issuer }}</p>

            <span class="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/8 text-slate-400 text-xs font-medium">
              {{ cert.year }}
            </span>

            <!-- Verified -->
            <div class="mt-5 flex items-center justify-center gap-2">
              <div class="w-5 h-5 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                <span class="text-green-400 text-xs">✓</span>
              </div>
              <span class="text-green-400 text-xs font-semibold">Verified</span>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-12 text-center reveal">
        <p class="text-slate-600 text-sm">
          Committed to continuous professional development and staying current with industry standards.
        </p>
      </div>
    </div>
  </section>
</template>
