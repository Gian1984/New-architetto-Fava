<template>
  <section class="max-w-full mx-auto px-4 pt-24 pb-10 sm:px-6 lg:px-12">
    <div class="mb-8 text-center">
      <h1 class="text-xl font-semibold tracking-tight text-gray-900 border-b border-black inline-block pb-2">
        PRESS
      </h1>
    </div>

    <ul class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="a in list" :key="a.slug" class="text-center">
        <NuxtLink
            :to="`/articles/${a.slug}`"
            class="group inline-block focus:outline-none focus:ring-2 focus:ring-black/30 rounded-sm"
            :aria-label="a.title"
        >
          <SiteImage
              :src="a.cover"
              :alt="a.title"
              class="w-52 h-auto mx-auto shadow transition-opacity group-hover:opacity-90"
              sizes="208px"
          />

          <!-- titolo HTML (quando presente) -->
          <h2
              v-if="a.titleHtml"
              class="mt-3 font-medium leading-snug text-gray-900"
              v-html="a.titleHtml"
          />

          <!-- fallback plain text -->
          <h2 v-else class="mt-3 font-medium leading-snug text-gray-900">
            {{ a.title }}
          </h2>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { publicArticles } from '~/utils/articleRegistry'

const list = publicArticles()

usePageSeo({
  title: 'Press: pubblicazioni su riviste | Claudio Fava Architetto, Torino',
  description: 'I progetti di Claudio Fava Architetto pubblicati su Come Ristrutturare la Casa, Cose di Casa e 100 Idee per Ristrutturare.',
  path: '/articles',
  image: '/img/PaintIt/SantAmbrogio_01b.webp',
  breadcrumb: [['Press', '/articles']]
})
</script>


