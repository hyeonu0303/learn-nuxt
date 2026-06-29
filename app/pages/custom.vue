<template>
  <NuxtLayout name="custom">
    <!-- 루트요소로 하면안됨 위에 div하나라도 있어야함  -->
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
  layoutTransition: false
})
</script>

<style scoped></style>