<script setup lang="ts">
const { params } = useRoute('portfolio-category')
const { fullName, projects } = await useProfile()

const categories = listCategories(projects)
const category = categories.find(({ slug }) => slug === params.category)

if (params.category && !category) {
  throw createError({ statusCode: 404, statusMessage: 'Category not found', fatal: true })
}

const visibleProjects = category
  ? projects.filter(project => project.category.slug === category.slug)
  : projects
const listTitle = category ? `List of ${category.name} projects` : 'List of projects'

usePageSeo({
  title: category ? listTitle : 'Portfolio',
  description: `${listTitle} by ${fullName}.`,
})
</script>

<template>
  <PageSection
    title="Portfolio"
    :description="listTitle"
  >
    <ProjectFilter :categories="categories" />
    <ProjectGrid :projects="visibleProjects" />
  </PageSection>
</template>
