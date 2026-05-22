<script setup>
import NavBar from '@/components/navbar/NavBar.vue'
import FooterSection from '@/components/footer/FooterSection.vue'
import { useScrollReveal } from '@/composables/useScrollReveal.js'

useScrollReveal()
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <NavBar />
    <main id="main-content">
      <slot />
    </main>
    <FooterSection />
  </div>
</template>
