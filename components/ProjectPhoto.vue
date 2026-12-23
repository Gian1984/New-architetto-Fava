<script setup lang="ts">
import { imageAlts } from '~/utils/imageAlts'
import { photoFull } from '~/utils/photo'

defineProps<{
  image: { imageSrc: string; imageAlt: string; primary?: boolean; status?: string }
  eager?: boolean
}>()
</script>

<template>
  <div>
    <p v-if="image.status" class="max-w-lg text-sm text-gray-600 mt-2 inline-flex items-center uppercase p-1 pr-2">
      {{ image.status }}
    </p>
    <a :href="photoFull(image.imageSrc)" data-fancybox="gallery-project" :data-caption="image.imageAlt">
      <SiteImage
          :src="image.imageSrc"
          :alt="imageAlts[image.imageSrc] ?? image.imageAlt"
          :eager="eager"
          sizes="(min-width: 1024px) 58vw, 100vw"
          :class="[
            image.primary ? 'lg:col-span-2 lg:row-span-2' : 'hidden lg:block',
            'w-full mt-3 hover:opacity-75'
          ]"
      />
    </a>
  </div>
</template>
