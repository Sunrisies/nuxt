// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/fonts', '@nuxtjs/mdc'],
  css: ['~/assets/css/main.css'],
  fonts: {
    families: [
      {
        name: 'Inter',
        provider: 'bunny',
      },
    ],
    providers: {
      google: false,
      googleicons: false,
    },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

})