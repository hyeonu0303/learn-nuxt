<template>
  <div>
    <NuxtLayout name="admin">
      <q-header elevated class="bg-primary text-white">
        <q-toolbar>
          <q-toolbar-title>Vue & Nuxt Mastery Admin</q-toolbar-title>
          <q-separator dark vertical />
        </q-toolbar>
      </q-header>

    </NuxtLayout>

  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false
})
</script>

<style scoped></style>