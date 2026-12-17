<script setup lang="ts">
const { fullName, educations, awards } = await useProfile()

usePageSeo({
  title: 'Education and Successes',
  description: `Educational institutions and successes of ${fullName}.`,
})
</script>

<template>
  <PageSection
    title="Education"
    description="educational institutions and my successes"
  >
    <h2 class="section-title">
      Education history
    </h2>
    <EducationCard
      v-for="education in educations"
      :key="education.id"
      :education="education"
    />

    <h2 class="section-title successes">
      Successes
    </h2>
    <AwardGallery :awards="awards" />
  </PageSection>
</template>

<style scoped>
.successes {
  margin-top: 45px;
}
</style>
