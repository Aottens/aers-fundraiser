// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  name: 'aers-fundraiser',
  rules: {
    'vue/multi-word-component-names': 'off',
    'vue/block-order': [
      'error',
      {
        order: ['script', 'template', 'style'],
      },
    ],
  },
})
