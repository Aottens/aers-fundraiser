<script setup lang="ts">
import NumberFlow from '@number-flow/vue'

const props = defineProps({
  startAmount: {
    type: Number,
    default: 0,
  },
  amount: {
    type: Number,
    default: 1100,
  },
  prefix: {
    type: String,
    default: '',
  },
  suffix: {
    type: String,
    default: '',
  },
  onScroll: {
    type: Boolean,
    default: true,
  },
  delay: {
    type: Number,
    default: 0,
  },
  currency: {
    type: Boolean,
    default: false,
  },
})

const { amount, startAmount, delay, onScroll } = toRefs(props)
const animateAmount = ref(toRaw(startAmount.value))
const counter = ref<HTMLElement | null>(null)

const formatOptions = computed(() => ({ useGrouping: true }))

const displayAmount = computed(() => Number(animateAmount.value))

onMounted(() => {
  if (!onScroll.value) {
    animateAmount.value = toRaw(amount.value)
    return
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      const entry = entries[0]
      if (entry && entry.isIntersecting) {
        if (delay.value) {
          setTimeout(() => {
            animateAmount.value = toRaw(amount.value)
          }, delay.value)
        }
        else {
          animateAmount.value = toRaw(amount.value)
        }
        obs.disconnect()
      }
    },
    {
      root: null,
      rootMargin: '0px 0px -20% 0px',
      threshold: 1,
    },
  )
  if (counter.value) {
    observer.observe(counter.value)
  }
})
</script>

<template>
  <span ref="counter">
    <client-only>
      <NumberFlow
        :value="displayAmount"
        :suffix="suffix"
        :prefix="prefix"
        :locales="'de-DE'"
        :format="formatOptions"
      />
      <template #fallback>
        {{ displayAmount }}
      </template>
    </client-only>
  </span>
</template>
