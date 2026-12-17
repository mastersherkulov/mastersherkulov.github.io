<script setup lang="ts">
const { fullName, photo } = await useProfile()

usePageSeo({
  title: 'Contact',
  description: `Get in touch with ${fullName} by Telegram or e-mail, or hire on Portfly.`,
})
</script>

<template>
  <PageSection
    title="Contact"
    description="contact me"
  >
    <ContactChat :photo="photo" />
    <SocialLinks class="contact__socials" />
  </PageSection>
</template>

<style scoped>
.contact__socials {
  justify-content: center;
}
</style>
