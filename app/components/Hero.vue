<script lang="ts" setup>
// import type { VNode, VNodeArrayChildren } from 'vue'
// import Counter from './Counter.vue'

const props = defineProps({
  goal: {
    type: [Number, String],
    default: 15000,
  },
  distance: {
    type: [Number, String],
    default: 1100,
  },
  raised: {
    type: [Number, String],
    default: 7850,
  },
})

const goal = computed(() => {
  return typeof props.goal === 'string' ? parseInt(props.goal) : props.goal
})
const raised = computed(() => {
  return typeof props.raised === 'string' ? parseInt(props.raised) : props.raised
})
const progress = computed(() => {
  return (raised.value / goal.value) * 100
})
const distance = computed(() => {
  return typeof props.distance === 'string' ? parseInt(props.distance) : props.distance
})

// const slots = useSlots()

// const processVNodes = (nodes: VNode[] | VNodeArrayChildren): VNode[] => {
//   return nodes.flatMap((node: any) => {
//     if (typeof node.children === 'string' && node.children.includes('{DISTANCE}')) {
//       const parts = node.children.split('{DISTANCE}')
//       return [
//         parts[0] && h('span', parts[0]),
//         h(Counter, { amount: props.distance }),
//         parts[1] && h('span', parts[1]),
//       ].filter(Boolean)
//     }
//     else if (Array.isArray(node.children)) {
//       return h(node.type, node.props, processVNodes(node.children))
//     }
//     return node
//   })
// }
</script>

<template>
  <div
    class="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-orange-50 via-white to-blue-50 lg:pb-28"
  >
    <!-- Decorative background elements -->
    <div class="absolute inset-0 overflow-hidden">
      <div
        class="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
      />
      <div
        class="absolute top-40 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"
      />
      <div
        class="absolute -bottom-8 left-2/9 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"
      />
      <nuxt-picture
        class="h-full w-full [&>img]:h-full [&>img]:w-full [&>img]:object-cover"
        format="avif,webp"
        src="/img/Hero.jpg"
      />
    </div>

    <!-- Content -->
    <div
      class="relative z-10 max-w-6xl lg:mx-auto p-8 lg:p-16 mx-4 my-8 bg-linear-to-br from-orange-50/70 via-white/70 to-blue-50/70 rounded-xl bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-70 border border-gray-100 shadow-2xl"
    >
      <div class="text-center space-y-6">
        <!-- Badge -->
        <div
          class="inline-flex items-center gap-2 bg-linear-to-r from-orange-500 to-orange-600 text-white px-5 py-2 rounded-full shadow-md text-sm"
        >
          <LucideHeart class="w-4 h-4 fill-current" />
          <span class="text-xs md:text-sm">Fietsen voor KWF - Kankerbestrijding</span>
        </div>

        <!-- Main Title -->
        <div class="space-y-3">
          <!-- <template v-if="slots.default">
            <component :is="processVNodes(slots.default())" />
            <slot />
          </template>
          ------ -->
          <h1 class="text-5xl md:text-7xl font-bold text-gray-900">
            <Counter :amount="distance" /> km voor
            <span class="block text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-orange-700">
              een wereld zonder kanker
            </span>
          </h1>
          <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Volg mijn fietstocht van Sneek naar Omaha Beach en steun de strijd tegen kanker
          </p>
        </div>

        <!-- Route Info Cards -->
        <div class="grid grid-cols-2 gap-4 max-w-xl mx-auto pt-6">
          <div class="bg-white/80 backdrop-blur-sm rounded-2xl px-2 py-6 md:p-6 shadow-md border border-green-100">
            <LucideMapPin class="w-10 h-10 text-green-500 mb-3 mx-auto" />
            <h3 class="font-bold text-gray-900 mb-1">
              Start: Sneek
            </h3>
            <p class="text-sm text-gray-600">
              Friesland, Nederland
            </p>
          </div>
          <div class="bg-white/80 backdrop-blur-sm rounded-2xl px-2 py-6 md:p-6 shadow-md border border-orange-100">
            <LucideFlag class="w-10 h-10 text-orange-500 mb-3 mx-auto" />
            <h3 class="font-bold text-gray-900 mb-1">
              Finish: Omaha Beach
            </h3>
            <p class="text-sm text-gray-600">
              Normandië, Frankrijk
            </p>
          </div>
        </div>

        <!-- Donation Progress -->
        <div class="max-w-xl mx-auto">
          <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-md border border-orange-100">
            <div class="flex justify-between items-baseline mb-3">
              <div class="text-left">
                <Counter
                  class="text-4xl font-bold text-orange-600"
                  :amount="raised"
                  prefix="€"
                />
                <div class="text-sm text-gray-600 mt-1">
                  opgehaald van €{{ goal.toLocaleString('nl-NL') }}
                </div>
              </div>
              <div class="flex items-center gap-2 bg-orange-100 px-3 py-1.5 rounded-full">
                <LucideTrendingUp class="w-4 h-4 text-orange-600" />
                <Counter
                  class="text-sm font-bold text-orange-600"
                  :amount="Math.round(progress)"
                  suffix="%"
                  :delay="300"
                />
              </div>
            </div>
            <Meter :progress="progress" />
            <p class="text-gray-500 mt-3 text-xs">
              Elk gedoneerde euro gaat naar onderzoek en behandeling van kanker
            </p>
          </div>
        </div>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <a
            href="#donate"
            class="group bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2 text-sm hover:[&>svg]:animate-heart"
          >
            <LucideHeart class="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
            <span>Doneer Nu</span>
          </a>
          <a
            href="#journey"
            class="bg-white hover:bg-gray-50 text-gray-900 px-8 py-3.5 rounded-full transition-all shadow-md border border-gray-200 hover:border-orange-300 flex items-center justify-center gap-2 text-sm"
          >
            <LucideMapPin class="w-5 h-5 text-orange-500" />
            <span>Scroll om de route te volgen</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
      <div class="text-center">
        <div
          class="w-6 h-10 border-2 border-orange-400 bg-orange-500/30 rounded-full flex items-start justify-center p-1.5 mx-auto mb-1"
        >
          <div class="w-1 h-3 bg-orange-500 rounded-full" />
        </div>
        <p class="text-xs text-white">
          Scroll om de reis te volgen
        </p>
      </div>
    </div>
  </div>
</template>
