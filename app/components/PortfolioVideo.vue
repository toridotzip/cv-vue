<script setup>
defineProps({
	vimeoId: String,
	description: String,
	thumbnail: String,
});

const isLoading = ref(true);
const isLoaded = ref(false);

function loadVideo() {
	isLoading.value = false;
	isLoaded.value = true;
}

function handleImageError() {
	// Fallback: the button already has a dark overlay with play icon,
	// so the image failing is fine — it just shows the overlay on black.
}
</script>

<template>
	<div class="flex flex-col justify-between py-4">
		<p
			class="pb-4"
			v-html="description" />
		<div style="padding: 56.25% 0 0 0; position: relative">
			<div
				v-if="isLoading && !isLoaded"
				class="absolute inset-0 flex items-center justify-center bg-silver-900 rounded-lg">
				<div class="flex flex-col items-center gap-3">
					<p class="text-sm text-silver-100">Loading video...</p>
				</div>
			</div>

			<button
				v-if="!isLoaded"
				type="button"
				class="absolute inset-0 rounded-lg cursor-pointer group"
				style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)"
				@click="loadVideo"
				>
				<img
					:src="thumbnail"
					:alt="description"
					class="absolute inset-0 w-full h-full object-cover rounded-lg opacity-60"
					@error="() => console.error('Thumbnail failed:', thumbnail)" />
				<div class="absolute inset-0 flex items-center justify-center rounded-lg">
					<div class="w-16 h-16 flex items-center justify-center bg-white opacity-90 rounded-full group-hover:opacity-100 transition">
						<svg class="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
							<path d="M8 5v14l11-7z" />
						</svg>
					</div>
				</div>
			</button>

			<iframe
				v-if="isLoaded"
				:src="
					'https://player.vimeo.com/video/' +
					vimeoId +
					'?badge=0&autopause=0&player_id=0&app_id=58479&dnt=1'
				"
				frameborder="0"
				allow="
					autoplay;
					fullscreen;
					picture-in-picture;
					clipboard-write;
					encrypted-media;
					web-share;
				"
				referrerpolicy="strict-origin-when-cross-origin"
				style="
					position: absolute;
					top: 0;
					left: 0;
					width: 100%;
					height: 100%;
				"
				class="rounded-lg"
				@load="isLoading = false" />
		</div>
	</div>
</template>
