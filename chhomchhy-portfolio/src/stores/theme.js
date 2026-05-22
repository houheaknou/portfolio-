import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const isDark = ref(true)

  function init() {
    const saved = localStorage.getItem('cc-theme')
    isDark.value = saved ? saved === 'dark' : true
    applyTheme()
  }

  function toggle() {
    isDark.value = !isDark.value
    applyTheme()
  }

  function applyTheme() {
    document.body.classList.toggle('light', !isDark.value)
    localStorage.setItem('cc-theme', isDark.value ? 'dark' : 'light')
  }

  return { isDark, toggle, init }
})
