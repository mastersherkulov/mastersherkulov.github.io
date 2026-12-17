<script setup lang="ts">
const profile = await useProfile()
const { fullName, skills, projects } = profile

const skillNames = groupSkills(rankSkills(skills, projects))
  .flatMap(group => group.skills.map(({ name }) => name))

usePageSeo({
  title: 'Skills',
  description: `Skills of ${fullName} with proficiency levels: ${formatList(skillNames)}.`,
})
</script>

<template>
  <PageSection
    title="Skills"
    description="choose a skill to see where I used it"
  >
    <SkillExplorer :profile="profile" />
  </PageSection>
</template>
