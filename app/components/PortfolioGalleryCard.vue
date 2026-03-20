<template>
	<div class="py-4">
		<p>
			Virtual gallery showing hybrid photography/video synth images from
			the series <span class="head">A New Error</span>.
		</p>
		<div
			class="relative flex flex-row w-full my-6 shadow-sm border border-silver-800 rounded-lg">
			<div class="relative p-2.5 w-2/5 shrink-0 overflow-hidden">
				<NuxtLink
					to="https://etc-vi.itch.io/newerror"
					target="_blank">
					<NuxtImg
						src="/Q4CE44.png"
						alt="card-image"
						class="h-full w-full rounded-md md:rounded-lg object-contain" />
				</NuxtLink>
			</div>
			<div class="flex flex-col justify-between m-4">
				<h2 class="head">A New Error - Virtual Exhibition</h2>
				<p class="pt-2">
					Generative artworks presented in a virtual gallery.
				</p>
				<p class="pt-5 mt-auto">
					<NuxtLink
						to="https://etc-vi.itch.io/newerror"
						target="_blank"
						>Download on itch.io</NuxtLink
					>
				</p>
			</div>
		</div>
	</div>
</template>
