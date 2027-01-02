<script setup lang="ts">
import { computed } from 'vue'
import { handleBackground } from '../layoutHelper'

const props = defineProps({
  image: {
    type: String,
  },
})
const style = computed(() => handleBackground(props.image))
</script>

<template>
  <div class="slidev-layout w-full h-full intro-image" :style="style">
    <slot />
    <img class="slidev-logo-bottomright" src="../static/imgs/logo.png" alt="logo" />
    <span class="slidev-copyright">(c) 2027 Yuito Akatsuki All rights reserved</span>
  </div>
</template>
