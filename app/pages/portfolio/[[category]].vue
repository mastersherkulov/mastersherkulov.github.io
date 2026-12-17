<script setup lang="ts">
const { params } = useRoute('portfolio-category')
const { fullName, projects } = await useProfile()

const category = listCategories(projects).find(({ slug }) => slug === params.category)

if (params.category && !category) {
  throw createError({ statusCode: 404, statusMessage: 'Category not found', fatal: true })
}

const visibleProjects = category
  ? projects.filter(project => project.category.slug === category.slug)
  : projects
const listTitle = category ? `List of ${category.name} projects` : 'List of projects'

const { siteUrl } = useRuntimeConfig().public

usePageSeo({
  title: category ? `${category.name} Projects` : 'Portfolio',
  description: `${category?.name ?? 'Software'} projects by ${fullName}: `
    + `${formatList(visibleProjects.map(({ shortName }) => shortName))}.`,
  parents: category && [{ name: 'Portfolio', path: '/portfolio' }],
})
useStructuredData(buildProjectList(listTitle, visibleProjects, siteUrl))
</script>

<template>
  <PageSection
    title="Portfolio"
    :description="listTitle"
  >
    <ProjectFilter :projects="projects" />
    <ProjectList :projects="visibleProjects" />
  </PageSection>
</template>
