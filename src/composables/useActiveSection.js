import { onMounted, onUnmounted, ref } from 'vue'

export function useActiveSection(sectionIds) {
  const activeId = ref(sectionIds[0] ?? '')

  function onScroll() {
    const scrollY = window.scrollY + 120
    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el && scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
        activeId.value = id
      }
    }
  }

  onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
  onUnmounted(() => window.removeEventListener('scroll', onScroll))

  return { activeId }
}
