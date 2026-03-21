<script setup>
const isReady = ref(false);

onMounted(async () => {
	isReady.value = true;
});
</script>

<template>
  <div class="min-h-dvh w-full bg-silver-950">
    <Transition name="fade">
      <div
        v-show="!isReady"
        class="bg-silver-950 flex justify-center items-center h-vh fixed inset-0 z-50">
        <p class="text-center text-silver-100">Loading...</p>
      </div>
    </Transition>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
	transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
	opacity: 0;
	filter: blur(1rem);
}

.fade-enter-active,
.fade-leave-active {
	transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
	opacity: 0;
}
</style>
