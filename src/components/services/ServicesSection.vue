<script setup>
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { usePortfolioStore } from '@/stores/portfolio.js'

const store = usePortfolioStore()
</script>

<template>
  <section id="services" class="section" aria-labelledby="services-heading">
    <div class="container-main">
      <SectionTitle
        label="Services"
        subtitle="Professional MEP quantity surveying services tailored to your project needs"
      >
        <span id="services-heading">What I Offer</span>
      </SectionTitle>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <article
          v-for="(service, i) in store.services"
          :key="service.title"
          :class="[
            'group relative glass rounded-2xl p-7 cursor-default overflow-hidden',
            'transition-all duration-400 hover:-translate-y-2',
            'reveal', `reveal-delay-${(i % 3) + 1}`,
          ]"
        >
          <!-- Hover glow bg -->
          <div
            :class="[
              'absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400',
              `bg-gradient-to-br ${service.gradient}`,
            ]"
          ></div>

          <!-- Glow border on hover -->
          <div class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
            style="box-shadow: inset 0 0 0 1px rgba(59,130,246,0.25);">
          </div>

          <!-- Content -->
          <div class="relative z-10">
            <!-- Icon -->
            <div
              :class="[
                'w-14 h-14 rounded-2xl mb-5 flex items-center justify-center text-2xl',
                'bg-gradient-to-br shadow-lg transition-all duration-300',
                'group-hover:scale-110 group-hover:shadow-xl',
                service.iconBg,
              ]"
            >
              {{ service.icon }}
            </div>

            <h3 class="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
              {{ service.title }}
            </h3>

            <p class="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
              {{ service.desc }}
            </p>

            <!-- Animated arrow -->
            <div class="mt-6 flex items-center gap-2 text-blue-400 text-sm font-semibold opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-350">
              Learn more
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
