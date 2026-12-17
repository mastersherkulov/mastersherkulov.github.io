<script setup lang="ts">
const { fullName } = await useProfile()

usePageSeo({
  title: 'Contact',
  description: `Contact ${fullName} by e-mail or Telegram.`,
})
</script>

<template>
  <PageSection
    title="Contact"
    description="contact me"
  >
    <h2 class="section-title">
      Send me an email
    </h2>
    <div class="email">
      <GreetingCard />
      <ContactForm />
    </div>

    <SocialLinks />

    <h2 class="section-title telegram">
      Send a message via<br>
      <Icon name="bxl:telegram" />Telegram
    </h2>
    <TelegramLinks />
  </PageSection>
</template>

<style scoped>
.email {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 24px;
  align-items: start;
  margin: 45px 0 24px;
}

.telegram {
  margin-top: 54px;
}

@media (max-width: 900px) {
  .email {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 650px) {
  .email {
    grid-template-columns: 1fr;
  }
}
</style>
