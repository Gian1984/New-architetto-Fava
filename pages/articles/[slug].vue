<template>
  <section class="max-w-full mx-auto p-6">
    <component :is="Comp" />
  </section>
</template>

<script setup lang="ts">
import { getArticleBySlug, loadArticleComponent } from '~/utils/articleRegistry'

const slug = useRoute().params.slug as string
const entry = getArticleBySlug(slug)

if (!entry) {
  throw createError({ statusCode: 404, statusMessage: 'Articolo non trovato', fatal: true })
}

const path = `/articles/${slug}`

usePageSeo({
  title: entry.seo.title || entry.title,
  description: entry.seo.description || entry.description || '',
  path,
  image: entry.seo.ogImage,
  type: 'article',
  graph: useEntryGraph(entry.seo.structuredData, path),
  breadcrumb: [['Press', '/articles'], [entry.title, path]]
})

// Caricato prima del render: testi e foto sono già nell'HTML
const Comp = shallowRef(await loadArticleComponent(slug))
</script>
