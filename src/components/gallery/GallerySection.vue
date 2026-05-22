<script setup>
import { ref, computed } from 'vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'

/* ── Album data ─────────────────────────────────────── */
const albums = ref([
  {
    id: 'projects',
    title: 'MEP Projects',
    icon: '🏗️',
    count: 8,
    coverGradient: 'from-blue-600 to-cyan-500',
    photos: [
      { id: 1,  label: 'Commercial Tower — Floor Plan',  gradient: 'from-blue-700 to-cyan-600',      icon: '🏢' },
      { id: 2,  label: 'Electrical Layout — Level 5',    gradient: 'from-blue-500 to-sky-400',        icon: '⚡' },
      { id: 3,  label: 'HVAC Duct Routing',              gradient: 'from-cyan-600 to-teal-500',       icon: '🌀' },
      { id: 4,  label: 'Plumbing Schematic',             gradient: 'from-sky-600 to-blue-500',        icon: '🔧' },
      { id: 5,  label: 'Fire Protection System',         gradient: 'from-blue-800 to-cyan-700',       icon: '🚒' },
      { id: 6,  label: 'BOQ Review Session',             gradient: 'from-indigo-600 to-blue-500',     icon: '📋' },
      { id: 7,  label: 'Site Coordination Meeting',      gradient: 'from-cyan-700 to-sky-600',        icon: '🤝' },
      { id: 8,  label: 'Project Handover',               gradient: 'from-blue-600 to-indigo-500',     icon: '🏆' },
    ],
  },
  {
    id: 'site',
    title: 'Site Visits',
    icon: '🦺',
    count: 6,
    coverGradient: 'from-orange-600 to-amber-500',
    photos: [
      { id: 1,  label: 'High-Rise Construction Progress', gradient: 'from-orange-700 to-amber-600',  icon: '🏗️' },
      { id: 2,  label: 'Mechanical Room Inspection',      gradient: 'from-amber-600 to-yellow-500',  icon: '⚙️' },
      { id: 3,  label: 'Rooftop HVAC Unit',               gradient: 'from-orange-500 to-red-400',    icon: '🌀' },
      { id: 4,  label: 'Electrical Panel Review',         gradient: 'from-yellow-600 to-orange-500', icon: '⚡' },
      { id: 5,  label: 'Underground Pipe Survey',         gradient: 'from-amber-700 to-orange-600',  icon: '🔩' },
      { id: 6,  label: 'Quality Check — Finishing',       gradient: 'from-orange-600 to-yellow-500', icon: '✅' },
    ],
  },
  {
    id: 'team',
    title: 'Team & Events',
    icon: '👥',
    count: 6,
    coverGradient: 'from-violet-600 to-purple-500',
    photos: [
      { id: 1,  label: 'Engineering Team Meeting',        gradient: 'from-violet-700 to-purple-600', icon: '👥' },
      { id: 2,  label: 'Project Kick-off Workshop',       gradient: 'from-purple-600 to-fuchsia-500',icon: '🚀' },
      { id: 3,  label: 'Company Annual Gathering',        gradient: 'from-fuchsia-600 to-violet-500',icon: '🎉' },
      { id: 4,  label: 'BIM Training Session',            gradient: 'from-violet-500 to-indigo-400', icon: '🖥️' },
      { id: 5,  label: 'Award Ceremony',                  gradient: 'from-purple-700 to-violet-600', icon: '🏅' },
      { id: 6,  label: 'Team Lunch Celebration',          gradient: 'from-violet-600 to-purple-500', icon: '🍽️' },
    ],
  },
  {
    id: 'certificates',
    title: 'Certificates',
    icon: '🏆',
    count: 4,
    coverGradient: 'from-emerald-600 to-teal-500',
    photos: [
      { id: 1,  label: 'AutoCAD Certification',           gradient: 'from-emerald-700 to-teal-600',  icon: '📐' },
      { id: 2,  label: 'Revit MEP Certification',         gradient: 'from-teal-600 to-cyan-500',     icon: '🏗️' },
      { id: 3,  label: 'Quantity Surveying Training',     gradient: 'from-green-600 to-emerald-500', icon: '📜' },
      { id: 4,  label: 'Construction Safety Training',    gradient: 'from-emerald-500 to-teal-400',  icon: '🦺' },
    ],
  },
  {
    id: 'football',
    title: 'Football Life',
    icon: '⚽',
    count: 6,
    coverGradient: 'from-pink-600 to-rose-500',
    photos: [
      { id: 1,  label: 'Saturday Match Day',              gradient: 'from-pink-700 to-rose-600',     icon: '⚽' },
      { id: 2,  label: 'Goal Celebration',                gradient: 'from-rose-600 to-pink-500',     icon: '🥳' },
      { id: 3,  label: 'Team Brotherhood',                gradient: 'from-pink-500 to-fuchsia-400',  icon: '🤝' },
      { id: 4,  label: 'Training Session',                gradient: 'from-rose-700 to-pink-600',     icon: '🏃' },
      { id: 5,  label: 'Free Kick Practice',              gradient: 'from-fuchsia-600 to-rose-500',  icon: '🎯' },
      { id: 6,  label: 'Tournament Victory',              gradient: 'from-pink-600 to-rose-500',     icon: '🏆' },
    ],
  },
  {
    id: 'travel',
    title: 'Travel & Life',
    icon: '✈️',
    count: 5,
    coverGradient: 'from-sky-600 to-blue-500',
    photos: [
      { id: 1,  label: 'Angkor Wat Visit',                gradient: 'from-sky-700 to-blue-600',      icon: '🏛️' },
      { id: 2,  label: 'Phnom Penh Riverside',            gradient: 'from-blue-600 to-sky-500',      icon: '🌅' },
      { id: 3,  label: 'Mountain Hike Weekend',           gradient: 'from-sky-500 to-cyan-400',      icon: '🏔️' },
      { id: 4,  label: 'Team Trip to Sihanoukville',      gradient: 'from-cyan-600 to-sky-500',      icon: '🏖️' },
      { id: 5,  label: 'Conference in Bangkok',           gradient: 'from-blue-700 to-sky-600',      icon: '🌆' },
    ],
  },
])

/* ── Navigation state ───────────────────────────────── */
const activeAlbum  = ref(null)
const lightboxPhoto = ref(null)

const currentPhotos = computed(() =>
  activeAlbum.value ? activeAlbum.value.photos : []
)

function openAlbum(album) {
  activeAlbum.value = album
  lightboxPhoto.value = null
}

function closeAlbum() {
  activeAlbum.value = null
  lightboxPhoto.value = null
}

function openLightbox(photo) {
  lightboxPhoto.value = photo
}

function closeLightbox() {
  lightboxPhoto.value = null
}

function prevPhoto() {
  const idx = currentPhotos.value.findIndex(p => p.id === lightboxPhoto.value.id)
  lightboxPhoto.value = currentPhotos.value[(idx - 1 + currentPhotos.value.length) % currentPhotos.value.length]
}

function nextPhoto() {
  const idx = currentPhotos.value.findIndex(p => p.id === lightboxPhoto.value.id)
  lightboxPhoto.value = currentPhotos.value[(idx + 1) % currentPhotos.value.length]
}

function handleLightboxKey(e) {
  if (!lightboxPhoto.value) return
  if (e.key === 'ArrowLeft')  prevPhoto()
  if (e.key === 'ArrowRight') nextPhoto()
  if (e.key === 'Escape')     closeLightbox()
}
</script>

<template>
  <section id="gallery" class="section" aria-labelledby="gallery-heading" @keydown="handleLightboxKey" tabindex="-1">
    <div class="container-main">

      <SectionTitle
        label="Gallery"
        subtitle="A visual snapshot of projects, team moments, and life beyond work"
      >
        <span id="gallery-heading">Photo Albums</span>
      </SectionTitle>

      <!-- ── Breadcrumb ── -->
      <div class="flex items-center gap-2 mb-7 text-sm reveal">
        <button
          class="text-blue-400 hover:text-blue-300 transition-colors font-medium"
          :class="activeAlbum ? 'cursor-pointer' : 'cursor-default pointer-events-none'"
          @click="closeAlbum"
        >All Albums</button>
        <template v-if="activeAlbum">
          <span class="text-slate-600">/</span>
          <span class="text-slate-300 font-semibold">{{ activeAlbum.icon }} {{ activeAlbum.title }}</span>
          <span class="ml-auto text-slate-500 text-xs">{{ activeAlbum.count }} photos</span>
        </template>
        <template v-else>
          <span class="ml-auto text-slate-500 text-xs">{{ albums.length }} albums</span>
        </template>
      </div>

      <!-- ══════════════ ALBUM GRID VIEW ══════════════ -->
      <Transition name="slide-up" mode="out-in">
        <div v-if="!activeAlbum" key="albums" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <article
            v-for="(album, i) in albums"
            :key="album.id"
            :class="['group cursor-pointer reveal', `reveal-delay-${(i % 3) + 1}`]"
            @click="openAlbum(album)"
            role="button"
            :aria-label="`Open ${album.title} album`"
          >
            <div class="rounded-2xl overflow-hidden glass border border-white/8 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10">

              <!-- 2×2 photo preview grid -->
              <div class="grid grid-cols-2 gap-0.5 bg-black/20 rounded-t-2xl overflow-hidden h-44">
                <div
                  v-for="j in 4"
                  :key="j"
                  :class="[
                    'flex items-center justify-center text-3xl relative overflow-hidden',
                    'bg-gradient-to-br',
                    album.coverGradient,
                    j === 1 ? 'col-span-1 row-span-1' : '',
                  ]"
                >
                  <!-- subtle pattern overlay -->
                  <div class="absolute inset-0 opacity-10"
                    style="background-image:linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px);background-size:16px 16px">
                  </div>
                  <span class="select-none z-10 group-hover:scale-110 transition-transform duration-300">
                    {{ album.photos[j - 1]?.icon ?? '🖼️' }}
                  </span>
                </div>
              </div>

              <!-- Album footer -->
              <div class="px-5 py-4 flex items-center justify-between">
                <div>
                  <p class="text-white font-bold text-sm group-hover:text-blue-400 transition-colors duration-300">
                    {{ album.icon }} {{ album.title }}
                  </p>
                  <p class="text-slate-500 text-xs mt-0.5">{{ album.count }} photos</p>
                </div>
                <div class="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:bg-blue-500/20 group-hover:border-blue-500/40 group-hover:text-blue-400 transition-all duration-300">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </div>
          </article>
        </div>

        <!-- ══════════════ PHOTOS GRID VIEW ══════════════ -->
        <div v-else key="photos" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <article
            v-for="(photo, i) in activeAlbum.photos"
            :key="photo.id"
            :class="['group cursor-pointer reveal', `reveal-delay-${(i % 3) + 1}`]"
            @click="openLightbox(photo)"
            role="button"
            :aria-label="`View photo: ${photo.label}`"
          >
            <div class="rounded-2xl overflow-hidden border border-white/8 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10">

              <!-- Photo placeholder -->
              <div :class="['h-48 bg-gradient-to-br relative overflow-hidden flex items-center justify-center', photo.gradient]">
                <div class="absolute inset-0 opacity-10"
                  style="background-image:linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px);background-size:20px 20px">
                </div>
                <div class="absolute w-32 h-32 bg-white/10 rounded-full -top-8 -right-8 group-hover:scale-125 transition-transform duration-500"></div>
                <div class="absolute w-20 h-20 bg-white/10 rounded-full -bottom-6 -left-6 group-hover:scale-110 transition-transform duration-500"></div>
                <span class="text-6xl z-10 select-none drop-shadow-2xl group-hover:scale-110 transition-transform duration-300">{{ photo.icon }}</span>

                <!-- Hover overlay with magnifier -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div class="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
                    </svg>
                  </div>
                </div>
              </div>

              <!-- Caption -->
              <div class="glass border-t-0 rounded-b-2xl px-4 py-3">
                <p class="text-white text-xs font-semibold leading-snug group-hover:text-blue-400 transition-colors duration-300">{{ photo.label }}</p>
              </div>
            </div>
          </article>
        </div>
      </Transition>

      <!-- ══════════════ LIGHTBOX ══════════════ -->
      <Transition name="fade">
        <div
          v-if="lightboxPhoto"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          @click.self="closeLightbox"
        >
          <div class="relative w-full max-w-lg">

            <!-- Close -->
            <button
              class="absolute -top-10 right-0 text-slate-400 hover:text-white transition-colors"
              @click="closeLightbox"
              aria-label="Close"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>

            <!-- Photo -->
            <div :class="['rounded-2xl h-72 bg-gradient-to-br flex items-center justify-center relative overflow-hidden', lightboxPhoto.gradient]">
              <div class="absolute inset-0 opacity-10"
                style="background-image:linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px);background-size:20px 20px">
              </div>
              <span class="text-8xl select-none drop-shadow-2xl">{{ lightboxPhoto.icon }}</span>
            </div>

            <!-- Caption bar -->
            <div class="mt-3 flex items-center justify-between glass rounded-xl px-5 py-3">
              <button
                class="text-slate-400 hover:text-white transition-colors"
                @click="prevPhoto"
                aria-label="Previous photo"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                </svg>
              </button>

              <div class="text-center">
                <p class="text-white text-sm font-semibold">{{ lightboxPhoto.label }}</p>
                <p class="text-slate-500 text-xs mt-0.5">
                  {{ currentPhotos.findIndex(p => p.id === lightboxPhoto.id) + 1 }} / {{ currentPhotos.length }}
                </p>
              </div>

              <button
                class="text-slate-400 hover:text-white transition-colors"
                @click="nextPhoto"
                aria-label="Next photo"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Transition>

    </div>
  </section>
</template>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from {
  opacity: 0;
  transform: translateY(16px);
}
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
