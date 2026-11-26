import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
	compatibilityDate: "2026-03-10",
	devtools: { enabled: false },

	css: ["./app/assets/css/base.css", "./app/assets/css/tailwind.css"],
	modules: [
		// "@nuxt/a11y", 
		"@nuxt/eslint", "@nuxt/image"],
	vite: {
		plugins: [tailwindcss()],
	},

	app: {
		head: {
			title: "viktoria k.",
			htmlAttrs: {
				lang: "en",
			},
			link: [
				{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
			],
		},
		pageTransition: { name: "page", mode: "out-in" },
	},

	spaLoadingTemplate: "./spaLoadingTemplate.html",

	devServer: { port: 10100 },

	nitro: {
		prerender: {
			crawlLinks: true,
		},
		hooks: {
			"prerender:generate"(route) {
				if (route.error) {
					console.error(
						"Prerender error on",
						route.route,
						route.error
					);
				}
			},
		},
	},
	image: {
		provider: "none",
	},
	ssr: true,
});
