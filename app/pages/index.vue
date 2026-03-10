<script setup>
import PortraitFloating from "~/components/PortraitFloating.vue";
</script>

<template>
	<div class="pt-[10vh] md:pt-4">
		<PortraitFloating />
		<div
			class="max-w-lg font-mono text-xs/tight md:text-base/5 md:pt-[16vh] mx-2 md:mx-auto pb-8">
			<main class="mx-2 body">
				<h1 class="head">
					Viktoria Köhler<span class="caret">_</span>
				</h1>
				<p class="lowercase subhead">Berlin, DE</p>
				<p class="pt-3">
					Portrait Photographer, Media Artist, Sysadmin
				</p>
				<p class="">
					<NuxtLink to="mailto:mail@tori.zip">mail@tori.zip</NuxtLink>
					|
					<NuxtLink
						to="https://matrix.to/#/@etcvi:matrix.tori.zip"
						target="_blank"
						>@etcvi:matrix.tori.zip</NuxtLink
					>
				</p>
				<p class="pt-4 pb-2">-</p>

				<p class="pt-2"><NuxtLink to="/cv">Résumé</NuxtLink></p>
				<p class="pt-2"><NuxtLink to="/ptf">Portfolio</NuxtLink></p>
				<p class="pt-2">
					<NuxtLink
						to="https://github.com/toridotzip"
						target="_blank"
						>GitHub</NuxtLink
					>
				</p>
			</main>
		</div>
	</div>
</template>
