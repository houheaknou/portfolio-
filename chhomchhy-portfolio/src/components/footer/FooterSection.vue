<script setup>
import { usePortfolioStore } from '@/stores/portfolio.js'
import logoImg from '@/assets/logo.png'

const store = usePortfolioStore()
const year = new Date().getFullYear()

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const quickLinks = [
  { label: 'About',        id: 'about'        },
  { label: 'Skills',       id: 'skills'       },
  { label: 'Services',     id: 'services'     },
  { label: 'Projects',     id: 'projects'     },
  { label: 'Experience',   id: 'experience'   },
  { label: 'Certificates', id: 'certificates' },
  { label: 'Gallery',      id: 'gallery'      },
  { label: 'Contact',      id: 'contact'      },
]
</script>

<template>
  <footer class="relative pt-16 pb-8 overflow-hidden" role="contentinfo">
    <!-- Top gradient divider -->
    <div class="gradient-divider mb-12"></div>

    <!-- Background glow -->
    <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] pointer-events-none"
      style="background: radial-gradient(ellipse at center, rgba(59,130,246,0.05) 0%, transparent 70%)">
    </div>

    <div class="container-main relative z-10">
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

        <!-- Branding -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3 mb-4">
            <div class="relative w-12 h-12">
              <div class="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/15 blur-md"></div>
              <img
                :src="logoImg"
                alt="Chhom Chhy Logo"
                class="relative w-12 h-12 rounded-xl object-contain"
                style="filter: drop-shadow(0 0 8px rgba(59,130,246,0.35))"
              />
            </div>
            <div>
              <div class="font-extrabold text-white text-lg">Chhom Chhy</div>
              <div class="text-xs text-slate-500 font-medium">MEP Quantity Surveyor</div>
            </div>
          </div>
          <p class="text-slate-500 text-sm leading-relaxed max-w-sm mb-6">
            Delivering accurate MEP cost solutions, professional BOQ preparation, and efficient project management services.
          </p>
          <!-- Social row -->
          <div class="flex gap-2">
            <a
              v-for="social in [
                { href: store.profile.linkedin, icon: '💼', label: 'LinkedIn' },
                { href: 'mailto:' + store.profile.email, icon: '📧', label: 'Email' },
                { href: 'tel:' + store.profile.phone, icon: '📱', label: 'Phone' },
              ]"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener"
              :aria-label="social.label"
              class="w-9 h-9 rounded-xl glass flex items-center justify-center text-base hover:bg-white/8 hover:border-blue-500/25 hover:scale-110 transition-all duration-200"
            >
              {{ social.icon }}
            </a>
          </div>
        </div>

        <!-- Quick links -->
        <div>
          <h3 class="text-xs font-bold text-white uppercase tracking-[0.2em] mb-5">Navigation</h3>
          <nav class="grid grid-cols-2 gap-1.5">
            <button
              v-for="link in quickLinks"
              :key="link.id"
              @click="scrollTo(link.id)"
              class="text-sm text-slate-500 hover:text-blue-400 transition-colors duration-200 text-left py-0.5 font-medium"
            >
              {{ link.label }}
            </button>
          </nav>
        </div>

        <!-- Contact info -->
        <div>
          <h3 class="text-xs font-bold text-white uppercase tracking-[0.2em] mb-5">Contact</h3>
          <div class="space-y-3">
            <a :href="'mailto:' + store.profile.email"
              class="flex items-center gap-2.5 text-sm text-slate-500 hover:text-blue-400 transition-colors duration-200">
              <span class="text-slate-600">📧</span> {{ store.profile.email }}
            </a>
            <a :href="'tel:' + store.profile.phone"
              class="flex items-center gap-2.5 text-sm text-slate-500 hover:text-blue-400 transition-colors duration-200">
              <span class="text-slate-600">📱</span> {{ store.profile.phone }}
            </a>
            <div class="flex items-center gap-2.5 text-sm text-slate-500">
              <span class="text-slate-600">📍</span> {{ store.profile.location }}
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="gradient-divider mb-6"></div>
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-slate-600 text-xs">
          © {{ year }} Chhom Chhy. Crafted with Vue 3, Vite &amp; Tailwind CSS.
        </p>
        <!-- Back to top -->
        <button
          @click="scrollTop"
          class="w-9 h-9 rounded-xl glass border border-blue-500/20 flex items-center justify-center text-blue-400 hover:bg-blue-500/10 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-200"
          aria-label="Back to top"
        >
          ↑
        </button>
      </div>
    </div>
  </footer>
</template>
