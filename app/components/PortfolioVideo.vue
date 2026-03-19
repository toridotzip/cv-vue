<script setup>
defineProps({
	vimeoId: String,
	description: String,
});

const isLoading = ref(true)
</script>

<template>
  <div class="flex flex-col justify-between py-4">
    <p class="pb-4" v-html="description" />
    <div style="padding: 56.25% 0 0 0; position: relative">
      <div
        v-if="isLoading"
        class="absolute inset-0 flex items-center justify-center bg-silver-900 rounded-lg"
      >
        <div class="flex flex-col items-center gap-3">
          <p class="text-sm text-silver-100">Loading video...</p>
        </div>
      </div>
      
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
        class="rounded-lg"
        @load="isLoading = false"
      />
    </div>
  </div>
</template>
