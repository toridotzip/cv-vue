<script setup>
const activeSection = ref(null)

const sections = {
  people: {
    label: 'People',
    group: 'Photo',
    content: `
      <div class="columns-2 sm:columns-3 gap-4 py-4">
        <a href="/assets/photo/port/photo01.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/port/photo01.webp"></a>
        <a href="/assets/photo/port/photo05.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/port/photo05.webp"></a>
        <a href="/assets/photo/port/photo02.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/port/photo02.webp"></a>
        <a href="/assets/photo/port/photo03.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/port/photo03.webp"></a>
        <a href="/assets/photo/port/photo07.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/port/photo07.webp"></a>
        <a href="/assets/photo/port/photo06.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/port/photo06.webp"></a>
      </div>`,
  },
  places: {
    label: 'Places',
    group: 'Photo',
    content: `
      <div class="columns-2 sm:columns-3 gap-4 py-4">
        <a href="/assets/photo/land/photo08.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/land/photo08.webp"></a>
        <a href="/assets/photo/land/photo06.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/land/photo06.webp" alt="an overgrown landscape framed by a weathered window of an abandoned building."></a>
        <a href="/assets/photo/land/photo04.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/land/photo04.webp"></a>
        <a href="/assets/photo/land/photo05.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/land/photo05.webp"></a>
        <a href="/assets/photo/land/photo02.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/land/photo02.webp"></a>
        <a href="/assets/photo/land/photo01.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/photo/land/photo01.webp"></a>
      </div>`,
  },
  leder: {
    label: 'Frank Leder',
    group: 'Video',
    content: `
      <div class="flex flex-col justify-between py-4">
        <p class="pb-4">Collaboration between fashion designer Frank Leder and winery Wasenhaus.</p>
        <div style="padding:56.25% 0 0 0;position:relative;">
          <iframe src="https://player.vimeo.com/video/370303662?badge=0&autopause=0&player_id=0&app_id=58479" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" style="position:absolute;top:0;left:0;width:100%;height:100%;" title="Frank Leder x Wasenhaus" class="rounded-lg"></iframe>
        </div>
      </div>`,
  },
  achtung: {
    label: 'Achtung Mode',
    group: 'Video',
    content: `
      <div class="flex flex-col justify-between py-4">
        <p class="pb-4">For Achtung Mode <a href="https://www.achtung-mode.com/product/schneewittchen-im-schwarzwald/" target="_blank">No. 40</a>.</p>
        <div style="padding:56.25% 0 0 0;position:relative;">
          <iframe src="https://player.vimeo.com/video/506341331?badge=0&autopause=0&player_id=0&app_id=58479" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" style="position:absolute;top:0;left:0;width:100%;height:100%;" title="Sehen sie Rot? - ACHTUNG Mode Schwarzwald Session" class="rounded-lg"></iframe>
        </div>
      </div>`,
  },
  newerror: {
    label: 'A New Error',
    group: 'Generative',
    content: `
      <div class="flex flex-col justify-between py-4">
        <p class="pb-4">Macro photographs documenting the build process of a eurorack video synthesizer, distorted until unrecognizable by said synth. Exhibited at /'fu:bar/ 2021. Full series presented in a digital gallery, downloadable on <a href="https://etc-vi.itch.io/newerror" target="_blank">itch.io</a>.</p>
        <div class="columns-2 sm:columns-4 gap-4 pt-2 md:pt-0">
          <a href="/assets/arts/synth01.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/synth01.webp" alt="a video synthesizer with many patch cables plugged into it, standing ontop of a crt tv."></a>
          <a href="/assets/arts/synth02.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/synth02.webp"></a>
          <a href="/assets/arts/synth03.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/synth03.webp"></a>
          <a href="/assets/arts/synth04.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/synth04.webp"></a>
        </div>
      </div>`,
  },
  databending: {
    label: 'Databending',
    group: 'Generative',
    content: `
      <div class="columns-2 sm:columns-3 gap-4 py-4">
        <a href="/assets/arts/gen05.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/gen05.webp"></a>
        <a href="/assets/arts/gen02.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/gen02.webp"></a>
        <a href="/assets/arts/gen03.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/gen03.webp"></a>
        <a href="/assets/arts/gen06.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/gen06.webp"></a>
        <a href="/assets/arts/gen08.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/gen08.webp"></a>
        <a href="/assets/arts/gen01.webp"><img class="h-auto max-w-full rounded-lg hover:blur-lg transition-[filter] ease-in-out duration-2000 mb-4" loading="lazy" decoding="async" src="/assets/arts/gen01.webp"></a>
      </div>`,
  },
  gallery: {
    label: 'Gallery',
    group: 'Interactive',
    content: `
      <div class="py-4">
        <p>Virtual gallery showing hybrid photography/video synth images from the series <span class="head">A New Error</span>.</p>
        <div class="relative flex flex-row w-full my-6 shadow-sm border border-silver-800 rounded-lg">
          <div class="relative p-2.5 w-2/5 shrink-0 overflow-hidden">
            <a href="https://etc-vi.itch.io/newerror" target="_blank">
              <img src="/assets/static/Q4CE44.png" alt="card-image" class="h-full w-full rounded-md md:rounded-lg object-contain"/>
            </a>
          </div>
          <div class="flex flex-col justify-between m-4">
            <h2 class="head">A New Error - Virtual Exhibition</h2>
            <p class="pt-2">Generative artworks presented in a virtual gallery.</p>
            <p class="pt-5 mt-auto">
              <a href="https://etc-vi.itch.io/newerror" target="_blank">Download on itch.io</a>
            </p>
          </div>
        </div>
      </div>`,
  },
}

// Group sections by category for rendering the nav
const groups = computed(() => {
  const grouped = {}
  for (const [key, section] of Object.entries(sections)) {
    if (!grouped[section.group]) grouped[section.group] = []
    grouped[section.group].push({ key, ...section })
  }
  return grouped
})

const activeContent = computed(() => {
  return activeSection.value ? sections[activeSection.value].content : null
})

function toggle(key) {
  activeSection.value = activeSection.value === key ? null : key
}

useHead({ title: 'portfolio - viktoria k.' })

</script>

<template>
  <div class="min-h-dvh flex flex-col justify-between max-w-lg font-mono text-xs/tight md:text-base/5 pt-[10vh] md:pt-[16vh] mx-2 md:mx-auto py-8">
    <main class="mx-2 body">
      <h1 class="head">Viktoria Köhler<span class="caret">_</span></h1>
      <p>Portfolio</p>
      <p class="pt-4 pb-2">-</p>

      <div class="flex flex-row justify-between">
        <div
          v-for="(items, group) in groups"
          :key="group"
          class="flex flex-col justify-baseline"
        >
          <h2 class="pt-2 subhead lowercase">{{ group }}</h2>
          <div class="pt-2 pl-2 flex flex-col">
            <a
              v-for="item in items"
              :key="item.key"
              class="cursor-pointer pt-2 first:pt-0"
              :class="{ 'text-silver-700': activeSection === item.key }"
              @click="toggle(item.key)"
            >
              {{ item.label }}
            </a>
          </div>
        </div>
      </div>

      <p class="pt-4">-</p>

      <div v-if="activeContent" v-html="activeContent" />
    </main>

    <div class="flex flex-row justify-between mx-2 mb-6 mt-auto">
      <NuxtLink to="/">../</NuxtLink>
    </div>
  </div>
</template>