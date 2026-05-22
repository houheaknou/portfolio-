<script setup>
import SectionTitle from '@/components/ui/SectionTitle.vue'
import PrimaryButton from '@/components/ui/PrimaryButton.vue'
import { usePortfolioStore } from '@/stores/portfolio.js'
import profileImg from '@/assets/profile1.jpg'

const store = usePortfolioStore()

const stats = [
  { value: '5+',  label: 'Years Experience', icon: '📅' },
  { value: '50+', label: 'Projects Done',     icon: '🏗️' },
  { value: '30+', label: 'Tenders Won',        icon: '📋' },
  { value: '100%', label: 'Dedication',        icon: '⭐' },
]

const infoItems = [
  { icon: '📧', label: 'Email',    key: 'email',    href: (v) => `mailto:${v}` },
  { icon: '📱', label: 'Phone',    key: 'phone',    href: (v) => `tel:${v}` },
  { icon: '💼', label: 'LinkedIn', key: 'linkedin', href: (v) => v, external: true, display: 'linkedin.com/in/chhomchhy' },
  { icon: '📍', label: 'Location', key: 'location', href: null },
]
</script>

<template>
  <section id="about" class="section" aria-labelledby="about-heading">
    <!-- Subtle glow -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div class="orb orb-cyan w-[500px] h-[500px] -right-40 top-20 opacity-8" style="filter:blur(120px)"></div>
    </div>

    <div class="container-main relative z-10">
      <SectionTitle label="About Me" subtitle="Passionate about delivering precise MEP cost solutions">
        <span id="about-heading">Who I Am</span>
      </SectionTitle>

      <div class="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

        <!-- ── Illustration side ── -->
        <div class="reveal-left flex justify-center">
          <div class="relative">

            <!-- Main square card with profile photo -->
            <div class="relative w-72 sm:w-80 h-72 sm:h-80 rounded-3xl overflow-hidden gradient-border shadow-2xl shadow-blue-500/10">
              <!-- Profile image -->
              <img
                :src="profileImg"
                alt="Chhom Chhy — MEP Quantity Surveyor"
                class="w-full h-full object-cover object-top"
              />
              <!-- Subtle gradient overlays -->
              <div class="absolute inset-0 bg-gradient-to-t from-[#020617]/70 via-transparent to-transparent pointer-events-none"></div>
              <div class="absolute inset-0 rounded-3xl dot-grid opacity-10 pointer-events-none mix-blend-overlay"></div>
              <!-- Name label at bottom -->
              <div class="absolute bottom-0 inset-x-0 px-5 py-4 pointer-events-none">
                <div class="text-white font-bold text-sm">Chhom Chhy</div>
                <div class="text-sky-400 text-xs font-semibold">MEP Quantity Surveyor</div>
              </div>
            </div>

            <!-- Accent dot grid (top-left decoration) -->
            <div class="absolute -top-5 -left-5 grid grid-cols-4 gap-2 opacity-40" aria-hidden="true">
              <div v-for="n in 16" :key="n" class="w-1.5 h-1.5 rounded-full bg-blue-500/50"></div>
            </div>

            <!-- Floating badge -->
            <div class="absolute -top-4 right-6 glass border border-green-500/25 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-semibold text-green-400">
              <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Available for Work
            </div>
          </div>
        </div>

        <!-- ── Content side ── -->
        <div class="reveal-right">
          <!-- Accent left-border heading -->
          <div class="flex items-start gap-4 mb-6">
            <div class="w-1 h-14 rounded-full bg-gradient-to-b from-blue-500 to-cyan-400 shrink-0 mt-1"></div>
            <div>
              <h3 class="text-3xl font-extrabold text-white">{{ store.profile.name }}</h3>
              <p class="text-sky-400 font-bold text-lg mt-1">{{ store.profile.role }}</p>
            </div>
          </div>

          <p class="text-slate-400 leading-relaxed mb-4 text-[0.9375rem]">
            I am a passionate <span class="text-white font-semibold">MEP Quantity Surveyor</span> with hands-on experience in
            quantity takeoff, BOQ preparation, cost estimation, tender documentation, project budgeting,
            and construction coordination.
          </p>
          <p class="text-slate-400 leading-relaxed mb-8 text-[0.9375rem]">
            I specialize in <span class="text-white font-semibold">mechanical, electrical, and plumbing systems</span>,
            delivering accurate cost analysis and efficient project solutions that help clients achieve
            their goals on time and within budget.
          </p>

          <!-- Info grid -->
          <div class="grid sm:grid-cols-2 gap-3 mb-8">
            <div
              v-for="item in infoItems"
              :key="item.label"
              class="glass glass-hover px-4 py-3 rounded-xl flex items-center gap-3 group cursor-default"
            >
              <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform duration-200">
                {{ item.icon }}
              </div>
              <div class="min-w-0">
                <div class="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">{{ item.label }}</div>
                <a
                  v-if="item.href"
                  :href="item.href(store.profile[item.key])"
                  :target="item.external ? '_blank' : undefined"
                  :rel="item.external ? 'noopener' : undefined"
                  class="text-sm text-white hover:text-blue-400 transition-colors truncate block font-medium"
                >
                  {{ item.display ?? store.profile[item.key] }}
                </a>
                <div v-else class="text-sm text-white truncate font-medium">{{ store.profile[item.key] }}</div>
              </div>
            </div>
          </div>

          <!-- CTA row -->
          <div class="flex flex-wrap gap-3">
            <PrimaryButton tag="a" :href="store.profile.cvUrl" :download="true" variant="primary">
              📄 Download CV
            </PrimaryButton>
            <PrimaryButton tag="a" :href="'mailto:' + store.profile.email" variant="outline">
              ✉️ Get In Touch
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
