<script setup lang="ts">
const { params } = useRoute('portfolio-category-slug')
const { fullName, projects } = await useProfile()

const project = projects.find(({ slug, category }) =>
  slug === params.slug && category.slug === params.category)

if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const { siteUrl } = useRuntimeConfig().public
const summary = project.description || `${project.name}, a project by ${fullName}.`
const technologies = project.skills.length > 0
  ? `Technologies: ${formatList(project.skills.map(({ name }) => name))}.`
  : ''

usePageSeo({
  title: project.name,
  description: `${summary} ${technologies}`.trim(),
  image: project.cover,
  parents: [
    { name: 'Portfolio', path: '/portfolio' },
    { name: project.category.name, path: categoryPath(project.category) },
  ],
})
useStructuredData(buildProject(project, siteUrl))
</script>

<template>
  <PageSection
    :title="project.name"
    :description="project.category.name"
    preserve-case
  >
    <div class="project">
      <div>
        <img
          v-for="(photo, index) in project.photos"
          :key="photo"
          :src="photo"
          :alt="`${project.name}, screenshot ${index + 1}`"
          :loading="index === 0 ? 'eager' : 'lazy'"
          class="project__photo"
        >
      </div>
      <ProjectDetails
        :project="project"
        :author="fullName"
      />
    </div>
  </PageSection>
</template>

<style scoped>
.project {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
  align-items: start;
}

.project__photo {
  display: block;
  width: 100%;
  margin-bottom: 12px;
  border-radius: 5px;
  box-shadow: 0 0 3px 0 var(--project-hover-boxshadow-color);
}

@media (max-width: 900px) {
  .project {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 650px) {
  .project {
    grid-template-columns: 1fr;
  }
}
</style>
