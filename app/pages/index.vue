<script setup lang="ts">
import { INTRO_PHRASES, SITE } from '~/config/site'

const { fullName, professions, projects } = await useProfile()

const firstName = fullName.split(' ')[0]
const projectNames = projects.map(({ shortName }) => shortName)

usePageSeo({
  title: [fullName, professions[0]].filter(Boolean).join(', '),
  description: `${fullName} is a ${formatList(professions)} based in ${SITE.location}. `
    + `See ${projects.length} projects, skills, work experience and certificates.`,
})
</script>

<template>
  <div>
    <CurrentLocation />
    <section class="intro">
      <h1 class="intro__title">
        <span class="intro__greeting">Hi</span>
        I'm <span class="intro__name">{{ firstName }}</span>
      </h1>
      <TypedText
        :phrases="INTRO_PHRASES"
        class="intro__phrases"
      />
      <SocialLinks class="intro__socials" />
    </section>
    <TagSphere :tags="projectNames" />
  </div>
</template>

<style scoped>
.intro {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: calc(100vh - 95px);
  padding: 18px calc(100vw / 18 + 32px);
}

.intro__title {
  z-index: 2;
  margin: -36px 0 0;
  font-size: 20vh;
  line-height: 1.5;
}

.intro__greeting {
  display: block;
}

.intro__name {
  color: var(--text-color-0);
}

.intro__phrases {
  z-index: 2;
  min-height: 90px;
  padding-top: 9px;
}

.intro__socials {
  position: relative;
  z-index: 9;
  margin-left: -8px;
}

@media (max-width: 900px) {
  .intro {
    padding-inline: 32px;
  }

  .intro__title {
    font-size: min(14vh, 16vw);
  }

  .intro__greeting {
    font-size: min(20vh, 24vw);
  }
}
</style>
