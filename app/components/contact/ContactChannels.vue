<script setup lang="ts">
import { HIRE_URL, SITE } from '~/config/site'

const props = defineProps<{
  subject: string
  message: string
}>()

const channels = computed(() => [
  {
    label: 'Telegram',
    value: `@${SITE.telegram}`,
    icon: 'bxl:telegram',
    url: buildTelegramUrl(SITE.telegram, props.message),
    target: '_blank',
  },
  {
    label: 'E-mail',
    value: SITE.email,
    icon: 'bxs:envelope',
    url: buildMailtoUrl(SITE.email, props.subject, props.message),
  },
  {
    label: 'Portfly',
    value: 'Hire me',
    icon: 'bxs:briefcase',
    url: HIRE_URL,
    target: '_blank',
  },
])
</script>

<template>
  <ul class="channels list-reset">
    <li
      v-for="{ label, value, icon, url, target } in channels"
      :key="label"
    >
      <a
        :href="url"
        :target="target"
        class="channel"
        rel="noopener"
        data-magnetic
      >
        <Icon
          :name="icon"
          class="channel__icon"
        />
        <span class="channel__text">
          <small class="channel__label">{{ label }}</small>
          {{ value }}
        </span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.channels {
  display: grid;
  grid-template-columns: 1fr 1.35fr 0.8fr;
  gap: 12px;
}

.channel {
  display: flex;
  gap: 12px;
  align-items: center;
  height: 100%;
  padding: 12px 16px;
  font-size: 15px;
  color: var(--text-color-1);
  background-color: var(--back-color-2);
  border-radius: 12px;
}

.channel:hover {
  color: var(--text-color-0);
  background-color: var(--chat-reply-back-color);
}

.channel__icon {
  font-size: 28px;
  color: var(--text-color-0);
}

.channel__text {
  min-width: 0;
  overflow-wrap: anywhere;
}

.channel__label {
  display: block;
  font-size: 12px;
  color: var(--text-color-2);
}

@media (max-width: 800px) {
  .channels {
    grid-template-columns: 1fr;
  }
}
</style>
