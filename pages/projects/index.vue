<template>
  <section class="mx-auto max-w-full px-4 pt-24 pb-10 sm:px-6 lg:px-12">
    <div class="mb-8 text-center">
      <h1 class="text-xl font-semibold tracking-tight text-gray-900 border-b border-black inline-block pb-2">
        PROGETTI
      </h1>
      <p class="mt-3 text-gray-600 max-w-2xl mx-auto">
        Selezione di lavori tra residenziale, retail e concept.
      </p>
    </div>

    <div v-if="list.length" class="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-8 lg:gap-x-12">
      <article v-for="p in list" :key="p.slug" class="group">
        <NuxtLink :to="`/projects/${p.slug}`" class="block">
          <div class="w-full overflow-hidden rounded-sm">
            <!-- Contenitore 16:9 -->
            <div class="relative w-full" style="padding-bottom:56.25%">
              <SiteImage
                  :src="p.cover"
                  :alt="imageAlts[p.cover] ?? p.title"
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                  class="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 group-hover:opacity-90"
              />
            </div>
          </div>
          <h2 class="mt-3 uppercase text-sm sm:text-base lg:text-lg font-medium text-black group-hover:text-gray-600">
            {{ p.title }}
          </h2>
        </NuxtLink>
      </article>
    </div>

    <p v-else class="text-center text-gray-500 py-24">
      Nessun progetto disponibile al momento.
    </p>
  </section>
</template>

<script setup lang="ts">
import { publicProjects } from '~/utils/projectRegistry'
import { imageAlts } from '~/utils/imageAlts'

usePageSeo({
  title: 'Progetti di ristrutturazione e interior design a Torino | Claudio Fava Architetto',
  description: 'Case, uffici, locali e concorsi: i progetti di Claudio Fava Architetto a Torino e provincia, tra ristrutturazioni, interni e arredi su misura.',
  path: '/projects',
  image: '/img/casagramsci/01.webp',
  breadcrumb: [['Progetti', '/projects']]
})

const list = publicProjects()
</script>
