<script setup>
defineProps({
	images: Array,
  description: String,
});

const emit = defineEmits(['image-click']);
</script>

<template>
	<div class="flex flex-col justify-between py-4">
    <p class="pb-4" v-html="description" />
		<div class="columns-2 sm:columns-3 gap-4 pt-2 md:pt-0">
			<div
				v-for="image in images"
				:key="image.src"
        class="cursor-[url(/add.svg)_12_12,pointer]"
				@click="(e) => { emit('image-click', image.src) }">
				<NuxtImg
					class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4"
					loading="lazy"
					decoding="async"
					:src="image.src"
					:alt="image.alt ?? ''" />
			</div>
		</div>
	</div>
</template>
