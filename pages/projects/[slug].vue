<template>
  <section class="max-w-full mx-auto px-4 py-8">
    <component :is="Comp" />
  </section>
</template>

<script setup lang="ts">
import { getProjectBySlug, loadProjectComponent } from '~/utils/projectRegistry'

const slug = useRoute().params.slug as string
const entry = getProjectBySlug(slug)

if (!entry) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const path = `/projects/${slug}`

usePageSeo({
  title: entry.seo.title || entry.title,
  description: entry.seo.description || entry.description || '',
  path,
  image: entry.seo.ogImage,
  type: 'article',
  graph: useEntryGraph(entry.seo.structuredData, path),
  breadcrumb: [['Progetti', '/projects'], [entry.title, path]]
})

// Caricato prima del render: testi e foto sono già nell'HTML
const Comp = shallowRef(await loadProjectComponent(slug))
</script>
