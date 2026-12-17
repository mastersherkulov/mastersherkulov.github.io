<script setup lang="ts">
const profile = await useProfile()

usePersonSchema(profile)

// Saves the proxied images as static files when the site is generated.
prerenderRoutes(listMediaPaths(profile))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
