<script setup>
import PortraitFloating from "~/components/PortraitFloating.vue";
import TitleHeader from "~/components/TitleHeader";

const headContent = `
  <p class="pt-3">
    Portrait Photographer, Media Artist, Sysadmin
  </p>
  <p>
    <a href="mailto:mail@tori.zip">mail@tori.zip</a> |
    <a href="https://matrix.to/#/@etcvi:matrix.tori.zip" target="_blank">@etcvi:matrix.tori.zip</a>
  </p>
`;
</script>

<template>
	<div class="pt-[10vh] md:pt-4">
		<PortraitFloating />
		<div
			class="max-w-lg font-mono text-xs/tight md:text-base/5 md:pt-[16vh] mx-2 md:mx-auto pb-8">
			<main class="mx-2 body">
				<TitleHeader
					subhead="Berlin, De"
					:content="headContent" />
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

<style>
.portrait-container {
	view-transition-name: portrait-floating;
}
</style>
