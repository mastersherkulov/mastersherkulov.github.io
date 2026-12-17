<script setup lang="ts">
const { fullName, skills } = await useProfile()

const groups = groupSkills(skills)

usePageSeo({
  title: 'Skills',
  description: `IT (programming) skills of ${fullName}.`,
})
</script>

<template>
  <PageSection
    title="Skills"
    description="programming skills"
  >
    <section
      v-for="group in groups"
      :key="group.name"
    >
      <h2 class="group-title">
        {{ group.name }}
      </h2>
      <SkillGrid :skills="group.skills" />
    </section>
  </PageSection>
</template>

<style scoped>
.group-title {
  position: relative;
  padding-left: 21px;
  margin: 63px 0 27px;
  font-size: 21px;
}

.group-title::before {
  position: absolute;
  top: 25%;
  left: 0;
  width: 12px;
  height: 12px;
  content: '';
  background-color: var(--text-color-0);
  border-top-left-radius: 100px;
}
</style>
