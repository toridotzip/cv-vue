<script setup>
defineProps({
	vimeoId: String,
	description: String,
});
</script>

<template>
	<div class="flex flex-col justify-between py-4">
		<p class="pb-4" v-html="description" />
		<div style="padding: 56.25% 0 0 0; position: relative">
			<iframe
				:src="'https://player.vimeo.com/video/' + vimeoId + '?badge=0&autopause=0&player_id=0&app_id=58479'"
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
				class="rounded-lg" />
		</div>
	</div>
</template>
