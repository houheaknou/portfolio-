<script setup>
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import HeroSection from '@/components/hero/HeroSection.vue'
import AboutSection from '@/components/about/AboutSection.vue'
import SkillsSection from '@/components/skills/SkillsSection.vue'
import ServicesSection from '@/components/services/ServicesSection.vue'
import ProjectsSection from '@/components/projects/ProjectsSection.vue'
import ExperienceSection from '@/components/experience/ExperienceSection.vue'
import CertificatesSection from '@/components/certificates/CertificatesSection.vue'
import GallerySection from '@/components/gallery/GallerySection.vue'
import ContactSection from '@/components/contact/ContactSection.vue'
</script>

<template>
  <DefaultLayout>
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ServicesSection />
    <ProjectsSection />
    <ExperienceSection />
    <CertificatesSection />
    <GallerySection />
    <ContactSection />
  </DefaultLayout>
</template>
