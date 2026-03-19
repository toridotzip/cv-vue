<script setup>
import PortraitFloating from "~/components/PortraitFloating.vue";
import TitleHeader from "~/components/TitleHeader.vue";

const headContent = `
	<p class="pt-3">
					Portrait Photographer, Media Artist, Sysadmin
				</p>
				<p class="">
					<a href="https://cv.tori.zip">cv.tori.zip</a> |
					<a href="mailto:mail@tori.zip">mail@tori.zip</a>
				</p>
`;

useHead({
	title: "cv - viktoria k.",
});
</script>

<template>
	<div class="min-h-dvh flex flex-col pt-[10vh] md:pt-4 pb-2">
		<PortraitFloating />
		<div
			class="flex flex-col justify-between max-w-lg font-mono text-xs/tight md:text-base/5 md:pt-[16vh] mx-2 md:mx-auto body min-h-0 flex-1">
			<main class="mx-2 body">
				<TitleHeader
					subhead="Berlin, DE"
					:content="headContent" />

				<div class="overflow-y-auto my-2 flex-1 min-h-0">
					<h2 class="pt-2 head lowercase">Profile</h2>
					<div class="pt-2 pl-3">
						<p class="">
							<span class="head">Lens-based</span> - multiple
							years experience assisting and filming for various
							fashion magazines and brands. Especially proficient
							in fashion films and beauty retouching
						</p>
						<p class="pt-2">
							<span class="head">Generative</span> - working with
							creative coding, video synthesizers and XR
						</p>
						<p class="pt-2">
							<span class="head">Systems</span> - wide-ranging
							skills in server and OS administration,
							virtualization, and network infrastructure
						</p>
					</div>
					<p class="pt-1">-</p>
					<h2 class="pt-2 head lowercase">Skills</h2>
					<div class="pt-2 pl-3">
						<p>
							<span class="head">Creative:</span> Photoshop
							(beauty retouching), Capture One (grading, studio
							workflows), Premiere
						</p>
						<p class="pt-2">
							<span class="head">Web:</span> Frontend with
							TailwindCSS, Vue, vanilla HTML/CSS
						</p>
						<p class="pt-2">
							<span class="head">Server:</span> Linux (Debian,
							Arch, NixOS), Docker, ProxMox
						</p>
					</div>
					<p class="pt-1">-</p>
					<h2 class="pt-2 head lowercase">Experience</h2>
					<div class="pt-2 pl-3">
						<p class="head">
							2025 - Present<span class="body"> | </span>TU Berlin
						</p>
						<p class="">System Integration Trainee</p>
						<p class="pt-2 head">
							2020 - 2025<span class="body"> | </span>Freelance
						</p>
						<p class="">Photographer, Videographer and Assistant</p>
						<p class="pt-2 head">
							Oct 2017 - Jan 2018<span class="body"> | </span>MBF
							Filmtechnik
						</p>
						<p class="">Camera Rental Intern</p>
					</div>
					<p class="pt-1">-</p>
					<h2 class="pt-2 head lowercase">Education</h2>
					<div class="pt-2 pl-3">
						<p class="head">B.A. Photography (Unfinished)</p>
						<p class="">2019 - 2023 | SRH University Berlin</p>
						<p class="pt-1 head">Abitur</p>
						<p>2017 | August-Hermann-Francke-Schule Gießen</p>
					</div>
				</div>
			</main>

			<footer
				class="flex flex-row justify-between mx-2 my-6 flex-shrink-0">
				<NuxtLink to="/" class="p-2 -m-2">../</NuxtLink>
				<NuxtLink
					to="/koehler_viktoria_resume.pdf"
					external
					target="_blank"
					class="p-2 -m-2"
					>Download PDF</NuxtLink
				>
			</footer>
		</div>
	</div>
</template>
