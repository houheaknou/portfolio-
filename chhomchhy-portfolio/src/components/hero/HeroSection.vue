<script setup>
import { usePortfolioStore } from '@/stores/portfolio.js'
import PrimaryButton from '@/components/ui/PrimaryButton.vue'
import SocialIcon from '@/components/ui/SocialIcon.vue'
import profileImg from '@/assets/profile.jpg'

const store = usePortfolioStore()

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="hero"
    class="hero-bg relative min-h-screen flex items-center overflow-hidden"
    aria-label="Hero"
  >
    <!-- ── Floating orbs ── -->
    <div class="orb orb-blue w-[600px] h-[600px] -top-32 -left-32 opacity-30" style="animation-delay: 0s"></div>
    <div class="orb orb-cyan w-[400px] h-[400px] top-1/2 -right-20 opacity-20" style="animation-delay: -3s"></div>
    <div class="orb orb-violet w-[300px] h-[300px] bottom-0 left-1/3 opacity-20" style="animation-delay: -6s"></div>

    <!-- ── Blueprint grid overlay ── -->
    <div class="absolute inset-0 blueprint-grid opacity-100 pointer-events-none"></div>

    <!-- ── Diagonal accent line ── -->
    <div class="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent pointer-events-none hidden lg:block"></div>

    <div class="container-main relative z-10 pt-28 pb-24">
      <div class="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        <!-- ── Left: text ── -->
        <div class="flex-1 text-center lg:text-left max-w-2xl">

          <!-- Available badge -->
          <div
            class="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass border border-green-500/20 text-sm font-semibold text-green-400 mb-8"
            style="animation: var(--animate-fade-up)"
          >
            <span class="relative flex h-2.5 w-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400"></span>
            </span>
            Available for Projects
          </div>

          <!-- Name heading -->
          <h1
            class="font-extrabold leading-none tracking-tight text-white mb-4"
            style="
              font-size: clamp(2.8rem, 8vw, 5.5rem);
              animation: var(--animate-fade-up);
              animation-delay: 0.1s;
              animation-fill-mode: both;
            "
          >
            Chhom<br>
            <span class="shimmer-text">Chhy</span>
          </h1>

          <!-- Role -->
          <div
            class="flex items-center justify-center lg:justify-start gap-4 mb-6"
            style="animation: var(--animate-fade-up); animation-delay: 0.2s; animation-fill-mode: both"
          >
            <div class="flex items-center gap-2 glass border border-blue-500/20 px-4 py-2 rounded-full">
              <span class="text-lg">⚙️</span>
              <span class="text-sky-400 font-bold text-lg tracking-wide">MEP Quantity Surveyor</span>
            </div>
          </div>

          <!-- Tagline -->
          <p
            class="text-slate-400 text-lg max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed"
            style="animation: var(--animate-fade-up); animation-delay: 0.3s; animation-fill-mode: both"
          >
            {{ store.profile.tagline }}
          </p>

          <!-- CTA Buttons -->
          <div
            class="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10"
            style="animation: var(--animate-fade-up); animation-delay: 0.4s; animation-fill-mode: both"
          >
            <PrimaryButton variant="primary" class="btn-glow" @click="scrollTo('contact')">
              ✉️ Hire Me
            </PrimaryButton>
            <PrimaryButton variant="outline" tag="a" :href="store.profile.cvUrl" :download="true">
              📄 Download CV
            </PrimaryButton>
          </div>

          <!-- Social icons -->
          <div
            class="flex items-center justify-center lg:justify-start gap-3"
            style="animation: var(--animate-fade-up); animation-delay: 0.5s; animation-fill-mode: both"
          >
            <SocialIcon :href="store.profile.linkedin" label="LinkedIn" icon="💼" />
            <SocialIcon :href="'mailto:' + store.profile.email" label="Email" icon="📧" />
            <SocialIcon :href="'tel:' + store.profile.phone" label="Phone" icon="📱" />

            <div class="w-px h-6 bg-white/10 mx-1"></div>
            <span class="text-xs text-slate-500 font-medium">{{ store.profile.location }}</span>
          </div>
        </div>

        <!-- ── Right: floating illustration ── -->
        <div
          class="flex-shrink-0 relative"
          style="animation: var(--animate-float)"
        >
          <!-- Outer glow ring -->
          <div class="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/25 to-cyan-400/15 blur-3xl scale-125 pointer-events-none"></div>

          <!-- Main circle -->
          <div class="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            <!-- Ring decoration -->
            <div class="absolute inset-0 rounded-full border border-blue-500/20"></div>
            <div class="absolute inset-3 rounded-full border border-cyan-400/10"></div>
            <div class="absolute inset-6 rounded-full border border-blue-500/10"></div>

            <!-- Profile photo -->
            <div class="absolute inset-6 rounded-full overflow-hidden ring-2 ring-blue-500/30 ring-offset-4 ring-offset-[#020617]">
              <img
                :src="profileImg"
                alt="Chhom Chhy"
                class="w-full h-full object-cover object-top"
                style="filter: drop-shadow(0 0 20px rgba(59,130,246,0.3))"
              />
              <!-- Subtle gradient overlay for depth -->
              <div class="absolute inset-0 bg-gradient-to-t from-[#020617]/30 via-transparent to-transparent pointer-events-none"></div>
            </div>

            <!-- Rotating dashed ring -->
            <div
              class="absolute inset-0 rounded-full border-2 border-dashed border-blue-500/15 pointer-events-none"
              style="animation: border-spin 20s linear infinite"
            ></div>
          </div>

          <!-- Floating stat cards -->
          <div
            v-for="(stat, i) in store.heroStats"
            :key="stat.label"
            :class="[
              'absolute glass gradient-border px-3 py-2 rounded-xl text-center min-w-[84px] shadow-lg',
              'hover:scale-105 transition-transform duration-200 cursor-default',
              i === 0 && '-top-4 -left-8 sm:-left-12',
              i === 1 && '-bottom-4 -right-8 sm:-right-12',
              i === 2 && 'top-1/2 -translate-y-1/2 -right-10 sm:-right-14',
            ]"
            :style="`animation: var(--animate-fade-up); animation-delay: ${0.6 + i * 0.1}s; animation-fill-mode: both`"
          >
            <div class="text-base mb-0.5">{{ stat.icon }}</div>
            <div class="text-lg font-extrabold gradient-text leading-none">{{ stat.value }}</div>
            <div class="text-[10px] text-slate-400 mt-0.5 whitespace-nowrap">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <!-- ── Scroll indicator ── -->
      <div
        class="hidden md:flex flex-col items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-600"
        aria-hidden="true"
      >
        <span class="text-xs tracking-[0.3em] uppercase font-medium">Scroll</span>
        <div class="w-px h-10 bg-gradient-to-b from-blue-500/50 to-transparent rounded-full"></div>
      </div>
    </div>
  </section>
</template>
