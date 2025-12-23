import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/hints',
    // 'nuxt-studio',
    '@nuxt/image',
    'nuxt-lucide-icons',
    '@vueuse/nuxt',
  ],
  imports: {
    presets: [{
      from: 'motion-v',
      imports: ['useMotion', 'motion'],
    }],
  },
  devtools: { enabled: true },
  css: ['./app/assets/styles/main.css'],
  compatibilityDate: '2024-04-03',
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
  // studio: {
  //   development: {
  //     sync: true // Enable development mode
  //   }
  // }
})
