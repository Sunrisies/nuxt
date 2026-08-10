// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxt/fonts',
    '@comark/nuxt',
    '@nuxt/content'
  ],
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
  nitro: {
    noExternals: true,
  },
  compatibilityDate: 'latest',
  devtools: { enabled: true },
})