<script setup lang="ts">
import { computed } from 'vue'
import { photoSet } from '~/utils/photo'

const props = defineProps<{ src: string; alt: string; sizes?: string; eager?: boolean }>()
const photo = computed(() => photoSet(props.src))
</script>

<template>
  <img
      :sizes="photo ? (sizes ?? '100vw') : undefined"
      :srcset="photo?.srcset"
      :src="photo?.src ?? src"
      :alt="alt"
      :width="photo?.width"
      :height="photo?.height"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
  />
</template>
