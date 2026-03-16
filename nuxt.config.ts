import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2026-03-10',
  devtools: { enabled: false },
  css: ['./app/assets/css/tailwind.css'],
  modules: ['@nuxt/a11y', '@nuxt/eslint', '@nuxt/image'],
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
      ],
    },
  },

  image: {
    provider: 'none',
  },
  
  nitro: {
    prerender: {  // keep building even if a route errors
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
})