<script setup lang="ts">
import { HOBBIES, SITE } from '~/config/site'

const profile = await useProfile()
const { fullName, photo, bio } = profile
const { siteUrl } = useRuntimeConfig().public
const faqs = buildFaqs(profile)

usePageSeo({
  title: `About ${fullName}`,
  description: bio,
})
useStructuredData(buildProfilePage(profile, siteUrl), buildFaqPage(faqs))
</script>

<template>
  <PageSection
    title="About Me"
    description="Brief information about me"
  >
    <div class="about">
      <img
        :src="photo"
        :alt="fullName"
        class="about__photo"
        width="800"
        height="800"
      >
      <div>
        <h2 class="about__name">
          {{ fullName }}
        </h2>
        <p class="about__nickname">
          {{ SITE.name }} (nickname)
        </p>
        <p class="about__text">
          {{ bio }}
        </p>
        <p class="about__text">
          I have developed mobile, desktop and WEB projects, for myself as well as
          for small and large organizations. There are many things I like to do,
          to see, and to experience. I like reading, writing, thinking, speaking
          and listening.
        </p>
      </div>
    </div>

    <SocialLinks />

    <h2 class="section-title faq-title">
      Questions &amp; Answers
    </h2>
    <FaqList :faqs="faqs" />

    <h2 class="section-title hobbies-title">
      Hobbies &amp; Interests
    </h2>
    <ul class="hobbies list-reset">
      <li
        v-for="{ label, icon } in HOBBIES"
        :key="label"
        class="hobby"
        data-magnetic
      >
        <Icon
          :name="icon"
          class="hobby__icon"
        />
        {{ label }}
      </li>
    </ul>
  </PageSection>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 16px;
  align-items: start;
  margin-bottom: 12px;
}

.about__photo {
  display: block;
  width: 100%;
  height: auto;
}

.about__name {
  margin: 0;
  font-size: 32px;
  line-height: 1;
  letter-spacing: 1px;
}

.about__nickname {
  margin: 0;
  letter-spacing: 2px;
  color: var(--text-color-2);
}

.about__text {
  margin: 18px 0 0;
  font-size: 18px;
  line-height: 27px;
  letter-spacing: 0.789px;
  word-spacing: 7px;
}

.faq-title,
.hobbies-title {
  margin-top: 72px;
}

.hobbies {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px 24px;
  padding: 0 12px;
}

.hobby {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  padding: 24px 12px;
  font-size: 18px;
  letter-spacing: 1px;
  color: var(--text-color-2);
  background-color: var(--back-color-2);
  border-radius: 7px;
}

.hobby__icon {
  font-size: 72px;
  color: var(--text-color-1);
  transition: all 0.3s;
}

.hobby:hover .hobby__icon {
  color: var(--text-color-0);
  transform: scale(1.2);
}

@media (max-width: 1100px) {
  .hobbies {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .about {
    grid-template-columns: 1fr 1fr;
  }

  .hobbies {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 650px) {
  .about {
    grid-template-columns: 1fr;
  }
}
</style>
