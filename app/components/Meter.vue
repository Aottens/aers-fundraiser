<script lang="ts" setup>
import { ref, toRefs, onMounted, watch } from 'vue'

const props = defineProps({
  progress: {
    type: Number,
    required: true,
  },
})

const { progress } = toRefs(props)
const meterRef = ref<HTMLElement | null>(null)
const animatedProgress = ref(0)

onMounted(() => {
  const observer = new IntersectionObserver((entries, obs) => {
    const entry = entries[0]
    if (entry && entry.isIntersecting) {
      animateToProgress()
      obs.disconnect()
    }
  }, { threshold: 0.2 })
  if (meterRef.value) {
    observer.observe(meterRef.value)
  }
})

function animateToProgress() {
  animatedProgress.value = 0
  const start = performance.now()
  const duration = 700
  const target = progress.value
  function step(now: number) {
    const elapsed = now - start
    const percent = Math.min(elapsed / duration, 1)
    animatedProgress.value = Math.round(target * percent)
    if (percent < 1) {
      requestAnimationFrame(step)
    }
    else {
      animatedProgress.value = target
    }
  }
  requestAnimationFrame(step)
}

watch(progress, (newVal) => {
  if (animatedProgress.value !== newVal) {
    animateToProgress()
  }
})
</script>

<template>
  <div
    ref="meterRef"
    class="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden"
  >
    <div
      class="bg-linear-to-r from-orange-500 to-orange-600 h-full rounded-full transition-all duration-500 relative overflow-hidden"
      :style="{ width: animatedProgress + '%' }"
    >
      <div
        class="absolute inset-0 bg-white/30"
        :style="{
          backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
          backgroundSize: '200% 100%',
        }"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
