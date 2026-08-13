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
    externals: {
      inline: ['better-sqlite3']
    }
  },
  // 路由规则：web 端 SSR，admin 端静态/SPA
  routeRules: {
    '/admin/**': { ssr: false },
  },
  // 禁用预渲染，避免 Nuxt 4 构建问题
  prerender: {
    routes: [],
  },
  compatibilityDate: 'latest',
  devtools: { enabled: true },
  // 启用实验性功能
  experimental: {
    viewTransition: true,
  },
})
