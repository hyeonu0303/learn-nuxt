<template>
  <NuxtLayout>
    <NuxtPage />
    <!-- page-key로 렌더링 조건을 정할 수 있음 (쓰지않기) :page-key="(route) => route.fullPath" -->
    <!-- RouterView는 이미 렌더링되기때문에 페이지가 넘어가도 렌더링이 안됨 NuxtPage는 가능함 -->
  </NuxtLayout>
</template>


<script setup lang="ts">
// nuxt의 진입점 
</script>