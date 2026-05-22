<script setup>
import { onMounted, ref } from 'vue'

const props = defineProps({
  name:  { type: String, required: true },
  level: { type: Number, required: true },
})

const filled = ref(0)

onMounted(() => {
  setTimeout(() => { filled.value = props.level }, 300)
})
</script>

<template>
  <div class="mb-4">
    <div class="flex justify-between items-center mb-1.5">
      <span class="text-sm font-medium text-white">{{ name }}</span>
      <span class="text-xs font-bold text-blue-400">{{ level }}%</span>
    </div>
    <div class="h-2 rounded-full bg-white/8 overflow-hidden">
      <div
        class="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-1000 ease-out"
        :style="{ width: filled + '%' }"
      ></div>
    </div>
  </div>
</template>
