<script setup>
import PortfolioImageGrid from "~/components/PortfolioImageGrid.vue";
import PortfolioVideo from "~/components/PortfolioVideo.vue";
import PortfolioGalleryCard from "~/components/PortfolioGalleryCard.vue";
import TitleHeader from "~/components/TitleHeader.vue";
import ImageModal from "~/components/ImageModal.vue";

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(SplitText);

const activeSection = ref(null);
const showModal = ref(false);
const modalSrc = ref("");
const gridRef = ref(null);

useHead({ title: "portfolio - viktoria k." });

const sections = {
	people: {
		label: "People",
		group: "Photo",
		type: "images",
		images: [
			{
				src: "/images/photo/port/photo01.webp",
				alt: "analog black and white portrait of a feminine person with bangs and heart-shaped glasses against a white wall, their hand gently touching their hair. illuminated by gentle natural light, the left side of their face is shrouded in soft shadow",
			},
			{
				src: "/images/photo/port/photo05.webp",
				alt: "analog black and white environmental portrait of a feminine person reclining among fallen branches on forest floor, with rows of pine trees creating depth in the soft-focus background",
			},
			{
				src: "/images/photo/port/photo02.webp",
				alt: "analog black and white portrait capturing a woman's contemplative downward gaze in dramatic low-key lighting, fingers of smoke spilling from her mouth and connecting to a cigarette, intentional motion blur evoking an altered mental state",
			},
			{
				src: "/images/photo/port/photo03.webp",
				alt: "intimate black and white portrait of a woman on her back, one hand resting at her forehead, the other pulling the ring of the collar she wears, shallow depth of field emphasizing texture and gesture",
			},
			{
				src: "/images/photo/port/photo07.webp",
				alt: "black and white portrait of a person in profile, facing away from the camera, standing inside an abandoned swimming pool with graffiti-covered walls, holding a can of spraypaint, silhouetted against large factory windows",
			},
			{
				src: "/images/photo/port/photo06.webp",
				alt: "candid black and white photograph of a silhouetted figure in a bedroom, bright light spilling from a sloped window, butterfly specimens and artwork visible on the walls, creating an intimate domestic scene",
			},
		],
	},
	places: {
		label: "Places",
		group: "Photo",
		type: "images",
		images: [
			{
				src: "/images/photo/land/photo08.webp",
				alt: "black and white architectural photograph of the brutalist ExRotaprint building featuring board-formed concrete facades, large windows, and cantilevered balconies, with a flowering tree obscuring the lower half",
			},
			{
				src: "/images/photo/land/photo06.webp",
				alt: "an overgrown landscape framed by a weathered window of an abandoned building. the decayed edges of the frame contrast with the lush foliage outside. wild plants reclaim the space, evoking a sense of nature overtaking forgotten ruins",
			},
			{
				src: "/images/photo/land/photo04.webp",
				alt: "atmospheric black and white photograph of an abandoned residential building partially obscured by pine trees and vegetation, appearing as if it's slowly being swallowed by the forest.",
			},
			{
				src: "/images/photo/land/photo05.webp",
				alt: "grainy black‑and‑white photo of an empty railway bridge framed by overhead lines against a cloudy sky.",
			},
			{
				src: "/images/photo/land/photo02.webp",
				alt: "grainy black and white photograph of a weathered utility pole with tangled power lines and cables silhouetted against dense tree foliage",
			},
			{
				src: "/images/photo/land/photo01.webp",
				alt: "grainy black‑and‑white photo looking up at a dilapidated gantry connecting two buildings against an overcast sky, emphasizing geometric forms and angular perspectives",
			},
		],
	},
	newerror: {
		label: "A New Error",
		group: "Generative",
		type: "images",
		description:
			'Macro photographs documenting the build process of a eurorack video synthesizer, distorted until unrecognizable by said synth. Exhibited at /’fu:bar/ 2021. Full series presented in a digital gallery, downloadable at <a href="https://etc-vi.itch.io/newerror" target="_blank">itch.io</a>.',
		images: [
			{
				src: "/images/arts/synth01.webp",
				alt: "a video synthesizer with many patch cables plugged into it, standing ontop of a crt tv displaying swirling bands of colors distorted by scanlines",
			},
			{
				src: "/images/arts/synth02.webp",
				alt: "close-up macro photograph of a CRT screen displaying video synthesizer output. visible RGB subpixels form vertical stripes in red, green, and blue. A glowing white waveform pattern emerges from the center, creating an abstract composition against the dark screen",
			},
			{
				src: "/images/arts/synth03.webp",
				alt: "video synthesizer visuals captured on CRT screen showing geometric shapes with pronounced chromatic aberration. angular white forms and warm orange-red gradients fragment across the pixel grid, creating layered forms with visible scanlines",
			},
			{
				src: "/images/arts/synth04.webp",
				alt: "abstract video synthesis composition on CRT screen featuring horizontal bands of RGB color strips against deep black. rectangular forms in red, yellow-green, and blue emerge from the darkness, interrupted by a single diagonal slash of white. visible subpixel structure creates a textured, digital-analog hybrid appearance",
			},
		],
	},
	databending: {
		label: "Databending",
		group: "Generative",
		type: "images",
		images: [
			{
				src: "/images/arts/gen05.webp",
				alt: "minimalist black and white abstraction with wavy horizontal distortion creating a ripple effect through geometric shapes, suggesting the form of a person, fragmented by audio processing of a portrait photograph",
			},
			{
				src: "/images/arts/gen02.webp",
				alt: "corrupted digital image with horizontal scan line distortion creating a ghostly abstraction in grayscale with chromatic aberration hints, revealing fragmented shapes from a sonified portrait photograph",
			},
			{
				src: "/images/arts/gen03.webp",
				alt: "high-contrast black and white composition with organic dithered patterns resembling foliage or cellular structures, created through audio manipulation of text, featuring flowing vertical channels and halftone-like textures",
			},
			{
				src: "/images/arts/gen06.webp",
				alt: "glitched landscape format transformed into horizontal bands of vibrant color noise, with RGB channel separation creating streaks of pink, cyan, and green across a darkened abstract composition from sonified photograph data",
			},
			{
				src: "/images/arts/gen08.webp",
				alt: "extreme datamosh effect reducing a portrait to crude halftone dots on black, creating a high-contrast stencil-like appearance with visible dithering patterns and heavy quantization from aggressive audio sonification",
			},
			{
				src: "/images/arts/gen01.webp",
				alt: "abstract glitch art with horizontal scan lines creating a textured pattern of vertical striations in grayscale, featuring light and dark bands with noise and distortion artifacts from audio sonification of text data",
			},
		],
	},
	leder: {
		label: "Frank Leder",
		group: "Video",
		type: "video",
		vimeoId: "370303662",
		thumbnail: "/wasenhaus.avif",
		description:
			"Collaboration between fashion designer Frank Leder and winery Wasenhaus.",
	},
	achtung: {
		label: "Achtung Mode",
		group: "Video",
		type: "video",
		vimeoId: "506341331",
		thumbnail: "/rothaus.avif",
		description:
			'For Achtung Mode <a href="https://www.achtung-mode.com/product/schneewittchen-im-schwarzwald/" target="_blank">No. 40.</a>',
	},
	gallery: {
		label: "Gallery",
		group: "Interactive",
		type: "gallery",
	},
};

// Group sections by category for rendering the nav
const groups = computed(() => {
	const grouped = {};
	for (const [key, section] of Object.entries(sections)) {
		if (!grouped[section.group]) grouped[section.group] = [];
		grouped[section.group].push({ key, ...section });
	}
	return grouped;
});

const active = computed(() =>
	activeSection.value ? sections[activeSection.value] : null
);

function toggle(key) {
	activeSection.value = activeSection.value === key ? null : key;
}

function handleClose() {
   showModal.value = false;
   setTimeout(() => {
     gridRef.value?.resetHover();
   }, 450); // delay tap slightly longer than 0.4s fade-leave transition
}

watch(
	() => active.value?.type === "images",
	async (shouldShow) => {
		if (shouldShow) {
			await nextTick();

			const split = SplitText.create(".split", {
				type: "lines, words",
			});

			gsap.from(split.words, {
				duration: 0.5,
				autoAlpha: 0,
				stagger: 0.1,
			});
		}
	}
);
</script>

<template>
	<div
		class="min-h-dvh flex flex-col justify-between max-w-lg font-mono text-xs/tight md:text-base/5 pt-[10vh] md:pt-4 mx-2 md:mx-auto py-8">
		<div class="md:pt-[16vh]">
			<main class="mx-2 body">
				<TitleHeader subhead="Portfolio" />

				<div class="flex flex-row justify-between">
					<div
						v-for="(items, group) in groups"
						:key="group"
						class="flex flex-col justify-baseline">
						<h2 class="pt-2 subhead lowercase">{{ group }}</h2>
						<div class="pt-2 pl-2 flex flex-col">
							<a
								v-for="item in items"
								:key="item.key"
								class="cursor-pointer pt-2 first:pt-0"
								:class="{
									'text-silver-700':
										activeSection === item.key,
								}"
								@click="toggle(item.key)">
								{{ item.label }}
							</a>
						</div>
					</div>
				</div>

				<p
					v-if="active?.type === 'images'"
					class="split pt-4">
					Click images to enlarge them, then tap anywhere to close.
				</p>

				<p class="pt-4">-</p>

				<template v-if="active">
					<PortfolioImageGrid
						v-if="active.type === 'images'"
						ref="gridRef"
						:images="active.images"
						:description="active.description"
						:modal-open="showModal"
						@image-click="
							(src) => {
								modalSrc = src;
								showModal = true;
							}
						" />
					<PortfolioVideo
						v-else-if="active.type === 'video'"
						:vimeo-id="active.vimeoId"
						:thumbnail="active.thumbnail"
						:description="active.description" />
					<PortfolioGalleryCard
						v-else-if="active.type === 'gallery'" />
				</template>
			</main>
		</div>

		<div class="flex flex-row justify-between mx-2 mb-6 mt-auto">
			<NuxtLink
				to="/"
				class="p-2 -m-2"
				>../</NuxtLink
			>
		</div>
		<ImageModal
			:show="showModal"
			:src="modalSrc"
			@close="handleClose" />
	</div>
</template>
