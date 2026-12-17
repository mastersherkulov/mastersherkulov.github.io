<script setup lang="ts">
const profile = await useProfile()
const { fullName, educations, awards } = profile
const { siteUrl } = useRuntimeConfig().public

usePageSeo({
  title: 'Education and Certificates',
  description: `${fullName}: ${awards.length} certificates and awards, and education at `
    + `${formatList(educations.map(({ institution }) => institution))}.`,
})
useStructuredData(buildCredentials(profile, siteUrl))
</script>

<template>
  <PageSection
    title="Education"
    description="education, certificates and awards"
  >
    <EducationPath :educations="educations" />
    <AwardGallery :awards="awards" />
  </PageSection>
</template>
