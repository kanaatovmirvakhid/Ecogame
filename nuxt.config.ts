// https://nuxt.com/docs/api/configuration/nuxt-config'

export default defineNuxtConfig({
  css: ['@/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxtjs/tailwindcss', '@pinia/nuxt', '@nuxtjs/i18n', '@nuxtjs/color-mode', '@nuxtjs/google-fonts', 'shadcn-nuxt', "nuxt-charts"],
  i18n: {
    defaultLocale: 'ru',
    strategy: 'no_prefix',
    locales: [
      {
        code: 'en',
        language: 'en-US',
        file: 'en.json'
      },
      {
        code: 'ru',
        language: 'ru-RU',
        file: 'ru.json'
      }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      fallbackLocale: 'ru',
      redirectOn: 'root'
    },
  },
  colorMode: {
    preference: 'system', // default value of $colorMode.preference
    fallback: 'light', // fallback value if not system preference found
    classPrefix: '',
    classSuffix: '',
    storage: 'localStorage', // or 'sessionStorage' or 'cookie'
    storageKey: 'nuxt-color-mode',
  },
  googleFonts: {
    families: {
      Inter: [400, 500, 600, 700],
      Roboto: [400, 700]
    },
    display: 'swap',   // важно для производительности
    preload: true,
    prefetch: false,
    download: false    // если true — шрифты будут скачаны локально
  },
  shadcn: {
    prefix: '',
    componentDir: '@/components/ui'
  }
})