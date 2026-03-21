<script setup>
defineProps({
	images: Array,
  description: String,
	modalOpen: Boolean,
});

const emit = defineEmits(['image-click']);
const hoveredImage = ref(null);

defineExpose({
	resetHover: () => {
		hoveredImage.value = null;
	},
});
</script>

<template>
	<div class="flex flex-col justify-between py-4">
    <p class="pb-4" v-html="description" />
		<div class="image-grid columns-2 sm:columns-3 gap-4 pt-2 md:pt-0" :style="modalOpen ? 'pointer-events: none' : ''">
			<div
				v-for="image in images"
				:key="image.src"
        class="image-wrapper cursor-[url(/add.svg)_12_12,pointer]"
				@mouseenter="hoveredImage = image.src"
				@mouseleave="hoveredImage = null"
				@click="(e) => { emit('image-click', image.src) }">
				<NuxtImg
					class="h-auto max-w-full rounded-lg transition-[filter] ease-in-out duration-1000 mb-4"
					:class="{
						'blur-lg':
							hoveredImage !== null && hoveredImage !== image.src,
					}"
					loading="lazy"
					decoding="async"
					:src="image.src"
					:alt="image.alt ?? ''" />
			</div>
		</div>
	</div>
</template>