import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2026-03-10',
  devtools: { enabled: false },

  css: ['./app/assets/css/base.css', './app/assets/css/tailwind.css'],
  modules: [
    '@nuxt/a11y', 
    '@nuxt/eslint', '@nuxt/image'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  app: {
    head: {
      title: 'viktoria k.', 
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=close'},
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  spaLoadingTemplate: './spaLoadingTemplate.html',

  devServer: { port: 10100 },

  nitro: {
    prerender: {  
      crawlLinks: true,
    },
    hooks: {
      'prerender:generate'(route) {
        if (route.error) {
          console.error('Prerender error on', route.route, route.error)
        }
      }
    },
  },
  image: {
    provider: 'none',
  },
  ssr: true,
})