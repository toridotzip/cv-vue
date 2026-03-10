import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2026-03-10',
  devtools: { enabled: false },
  css: ['.app/assets/css/tailwind.css'],
  modules: ['@nuxt/a11y', '@nuxt/eslint'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
})