<script setup>
const props = defineProps({
	show: Boolean,
	src: String,
});

const emit = defineEmits(["close"]);
</script>

<template>
	<Teleport to="body">
		<Transition name="fade">
			<div
				v-if="show"
				class="fixed inset-0 z-50 flex items-center justify-center bg-black/85 text-gray-100 backdrop-blur-xs p-10"
				@click.self="emit('close')">
				<div class="absolute top-3 right-3 ">
					<button
						class="flex items-center p-2 hover:cursor-pointer"
						aria-label="Close"
						@click="emit('close')">
            <span class="material-symbols-outlined">
            close
            </span>
					</button>
				</div>
				<div
					class="w-full h-full flex items-center justify-center"
					@click.self="emit('close')">
					<NuxtImg
						v-if="src"
						:src="src"
						class="max-w-full max-h-full object-contain"
						@click.self="emit('close')" />
				</div>
			</div>
		</Transition>
	</Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
	transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
	opacity: 0;
}

.material-symbols-outlined {
  font-size: 48px;
  font-variation-settings:
  'FILL' 0,
  'wght' 400,
  'GRAD' 0,
  'opsz' 48
}
</style>
