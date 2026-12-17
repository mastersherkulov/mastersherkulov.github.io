<script setup lang="ts">
const { fullName, employers } = await useProfile()

usePageSeo({
  title: 'Employment',
  description: `Current and former organizations where ${fullName} worked.`,
})
</script>

<template>
  <PageSection
    title="Employment"
    description="current and former organizations"
  >
    <EmployerCard
      v-for="employer in employers"
      :key="employer.name"
      :employer="employer"
    />
  </PageSection>
</template>
