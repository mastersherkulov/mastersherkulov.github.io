<script setup lang="ts">
const { fullName, employers, projects } = await useProfile()

const jobs = listJobs(employers)
const currentJobs = jobs.filter(({ isCurrent }) => isCurrent)
const pastJobs = jobs.filter(({ isCurrent }) => !isCurrent)

usePageSeo({
  title: 'Work Experience',
  description: `Work experience of ${fullName}: ${formatList(employers.map(({ name }) => name))}.`,
})
</script>

<template>
  <PageSection
    title="Employment"
    description="current and former organizations"
  >
    <CurrentJob
      v-for="job in currentJobs"
      :key="job.id"
      :job="job"
      :projects="projects"
      class="current-job"
    />
    <template v-if="pastJobs.length">
      <h2 class="path-title">
        Career path
      </h2>
      <div>
        <PastJob
          v-for="job in pastJobs"
          :key="job.id"
          :job="job"
          :projects="projects"
        />
      </div>
    </template>
  </PageSection>
</template>

<style scoped>
.current-job {
  margin-bottom: 20px;
}

.path-title {
  margin: 64px 0 28px;
  font-size: 26px;
  text-align: center;
}

@media (max-width: 800px) {
  .path-title {
    margin: 44px 0 20px;
    text-align: left;
  }
}
</style>
