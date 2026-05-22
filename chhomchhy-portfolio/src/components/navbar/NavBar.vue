<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useThemeStore } from '@/stores/theme.js'
import { usePortfolioStore } from '@/stores/portfolio.js'
import logoImg from '@/assets/logo.png'

const themeStore     = useThemeStore()
const portfolioStore = usePortfolioStore()

const scrolled  = ref(false)
const menuOpen  = ref(false)
const activeId  = ref('hero')

const navLinks = [
  { label: 'About',        id: 'about'        },
  { label: 'Skills',       id: 'skills'       },
  { label: 'Services',     id: 'services'     },
  { label: 'Projects',     id: 'projects'     },
  { label: 'Experience',   id: 'experience'   },
  { label: 'Certificates', id: 'certificates' },
  { label: 'Gallery',      id: 'gallery'      },
  { label: 'Contact',      id: 'contact'      },
]

const sectionIds = ['hero', ...navLinks.map((l) => l.id)]

function onScroll() {
  scrolled.value = window.scrollY > 50
  const y = window.scrollY + 130
  sectionIds.forEach((id) => {
    const el = document.getElementById(id)
    if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
      activeId.value = id
    }
  })
}

function scrollTo(id) {
  menuOpen.value = false
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    :class="[
      'fixed top-0 inset-x-0 z-50 transition-all duration-500',
      scrolled
        ? 'py-3 backdrop-blur-2xl bg-[rgba(2,6,23,0.85)] border-b border-white/5 shadow-2xl shadow-black/30'
        : 'py-5 bg-transparent',
    ]"
    role="banner"
  >
    <div class="container-main flex items-center justify-between gap-4">

      <!-- ── Logo ── -->
      <a
        href="#hero"
        @click.prevent="scrollTo('hero')"
        class="flex items-center gap-3 select-none group shrink-0"
        aria-label="Go to top"
      >
        <!-- Logo image -->
        <div class="relative w-10 h-10">
          <div class="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/30 to-cyan-400/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>
          <img
            :src="logoImg"
            alt="Chhom Chhy Logo"
            class="relative w-10 h-10 rounded-xl object-contain group-hover:scale-105 transition-transform duration-300"
            style="filter: drop-shadow(0 0 8px rgba(59,130,246,0.4))"
          />
        </div>
        <div class="hidden sm:block leading-tight">
          <div class="font-bold text-white text-sm">Chhom Chhy</div>
          <div class="text-xs text-slate-500 font-medium">MEP Quantity Surveyor</div>
        </div>
      </a>

      <!-- ── Desktop navigation ── -->
      <nav class="hidden xl:flex items-center gap-1" aria-label="Main navigation">
        <button
          v-for="link in navLinks"
          :key="link.id"
          @click="scrollTo(link.id)"
          :class="[
            'relative px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200 group',
            activeId === link.id
              ? 'text-white'
              : 'text-slate-400 hover:text-white',
          ]"
          :aria-current="activeId === link.id ? 'page' : undefined"
        >
          {{ link.label }}
          <!-- Animated underline -->
          <span
            :class="[
              'absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300',
              activeId === link.id ? 'w-4/5 opacity-100' : 'w-0 opacity-0 group-hover:w-3/5 group-hover:opacity-70',
            ]"
          ></span>
        </button>
      </nav>

      <!-- ── Actions ── -->
      <div class="flex items-center gap-2 shrink-0">
        <!-- Theme toggle -->
        <button
          @click="themeStore.toggle()"
          class="w-9 h-9 rounded-xl glass flex items-center justify-center text-base transition-all duration-200 hover:scale-110 hover:border-blue-500/30"
          :aria-label="themeStore.isDark ? 'Light mode' : 'Dark mode'"
        >
          <span>{{ themeStore.isDark ? '☀️' : '🌙' }}</span>
        </button>

        <!-- CV Download (desktop) -->
        <a
          :href="portfolioStore.profile.cvUrl"
          download
          class="hidden sm:flex btn-primary text-sm px-5 py-2"
        >
          <span>📄</span> Resume
        </a>

        <!-- Hamburger (mobile) -->
        <button
          @click="menuOpen = !menuOpen"
          class="xl:hidden w-9 h-9 rounded-xl glass flex flex-col items-center justify-center gap-1.5 transition-all duration-200 hover:border-blue-500/30"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="menuOpen"
        >
          <span :class="['block w-4.5 h-0.5 bg-white rounded-full transition-all duration-300', menuOpen && 'rotate-45 translate-y-2']" style="width:18px" />
          <span :class="['block h-0.5 bg-white rounded-full transition-all duration-300', menuOpen ? 'opacity-0 w-0' : 'w-[18px]']" />
          <span :class="['block w-4.5 h-0.5 bg-white rounded-full transition-all duration-300', menuOpen && '-rotate-45 -translate-y-2']" style="width:18px" />
        </button>
      </div>
    </div>

    <!-- ── Mobile menu ── -->
    <Transition
      enter-active-class="transition-all duration-350 ease-out"
      enter-from-class="opacity-0 -translate-y-3 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-3 scale-95"
    >
      <nav
        v-if="menuOpen"
        class="xl:hidden mt-3 mx-4 rounded-2xl backdrop-blur-2xl bg-[rgba(2,6,23,0.92)] border border-white/8 p-4 shadow-2xl shadow-black/40"
        aria-label="Mobile navigation"
      >
        <div class="grid grid-cols-2 gap-1 mb-4">
          <button
            v-for="link in navLinks"
            :key="link.id"
            @click="scrollTo(link.id)"
            :class="[
              'px-4 py-2.5 rounded-xl text-sm font-medium text-left transition-all duration-200',
              activeId === link.id
                ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5',
            ]"
          >
            {{ link.label }}
          </button>
        </div>
        <div class="gradient-divider my-1 mb-4"></div>
        <div class="flex gap-2">
          <a
            :href="portfolioStore.profile.cvUrl"
            download
            class="btn-primary flex-1 justify-center text-sm py-2.5"
          >
            📄 Download Resume
          </a>
        </div>
      </nav>
    </Transition>
  </header>
</template>
