<script setup>
import PortraitFloating from "~/components/PortraitFloating.vue";
let em = "tori.zip"
let ph = "719 4002"

useHead({
  title: 'cv - viktoria k.',
})

async function obfuscate() {
  em = ("mail" + "@" + em)
document.getElementById("mail").innerHTML = ('<a href="mailto:' + em + '">' + em + '</a>')

ph = ("+49 175 " + ph)
document.getElementById("phone").innerHTML = ('<a href="tel:' + ph + '">' + ph + '</a>')
}

onMounted(async () => {
  obfuscate();
});
</script>

<template>
  <div class="pt-[10vh] md:pt-4">
 		<PortraitFloating />
    <div class="flex flex-col justify-between max-w-lg font-mono text-xs/tight md:text-base/5 md:pt-[16vh] mx-2 md:mx-auto pb-8">
        <main class="mx-2 body">
            <h1 class="head">Viktoria Köhler<span class="caret">_</span></h1>
            <p class="lowercase subhead">Berlin, DE</p>
            <p class="pt-3">Portrait Photographer, Media Artist, Sysadmin</p>
            <p class="">
                <a href="https://cv.tori.zip">cv.tori.zip</a> |
                <span id="mail" /> |
                <span id="phone" />
            </p>
            <p class="pt-2">-</p>
            <h2 class="pt-2 head lowercase">Profile</h2>
                <div class="pt-2 pl-3">
                    <p class=""><span class="head">Lens-based</span> - multiple years experience assisting and filming for various fashion magazines and brands. Especially proficient in fashion films and beauty retouching</p>
                    <p class="pt-2"><span class="head">Generative</span> - working with creative coding, video synthesizers and XR</p>
                    <p class="pt-2"><span class="head">Systems</span> - wide-ranging skills in server and OS administration, virtualization, and network infrastructure</p>
                </div>
            <p class="pt-1">-</p>
            <h2 class="pt-2 head lowercase">Skills</h2>
                <div class="pt-2 pl-3">
                    <p><span class="head">Creative:</span> Photoshop (beauty retouching), Capture One (grading, studio workflows), Premiere</p>
                    <p class="pt-2"><span class="head">Web:</span> Frontend with TailwindCSS, Hugo, vanilla HTML/CSS</p>
                    <p class="pt-2"><span class="head">Server:</span> Linux (Debian, Arch, NixOS), Docker, ProxMox</p>
                </div>
            <p class="pt-1">-</p>
            <h2 class="pt-2 head lowercase">Experience</h2>
                <div class="pt-2 pl-3">
                    <p class="head">2025 - Present<span class="body"> | </span>TU Berlin</p>
                    <p class="">System Integration Trainee</p>
                    <p class="pt-2 head">2020 - 2025<span class="body"> | </span>Freelance</p>
                    <p class="">Photographer, Videographer and Assistant</p>
                    <p class="pt-2 head">Oct 2017 - Jan 2018<span class="body"> | </span>MBF Filmtechnik</p>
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
        </main>
        <div class="flex flex-row justify-between mx-2 my-6">
            <a href="/index.html">../</a>
            <a href="/assets/static/koehler_viktoria_resume.pdf" target="_blank">Download PDF</a>
        </div>
    </div>
  </div>
</template>