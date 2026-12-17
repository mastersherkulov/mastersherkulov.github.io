<script setup lang="ts">
import { CONTACT_TOPICS } from '~/config/site'

defineProps<{ photo: string }>()

const topic = ref<typeof CONTACT_TOPICS[number]>(CONTACT_TOPICS[0])
</script>

<template>
  <div class="chat">
    <div class="chat__row">
      <img
        :src="photo"
        alt=""
        class="chat__photo"
        width="800"
        height="800"
      >
      <div class="chat__messages">
        <p class="bubble">
          Hi, I’m Farrukh. Nice to meet you!
        </p>
        <p
          id="chat-question"
          class="bubble"
        >
          What would you like to talk about?
        </p>
      </div>
    </div>

    <div
      class="topics"
      role="radiogroup"
      aria-labelledby="chat-question"
    >
      <label
        v-for="option in CONTACT_TOPICS"
        :key="option.label"
        class="topic"
        :class="{ 'topic--active': option.label === topic.label }"
        data-magnetic
      >
        <input
          v-model="topic"
          type="radio"
          name="topic"
          class="visually-hidden"
          :value="option"
        >
        <Icon :name="option.icon" />
        {{ option.label }}
      </label>
    </div>

    <div
      class="chat__reply"
      aria-live="polite"
    >
      <Transition
        name="reply"
        mode="out-in"
      >
        <p
          :key="topic.label"
          class="bubble bubble--reply"
        >
          {{ topic.message }}
        </p>
      </Transition>
    </div>

    <div class="chat__row">
      <img
        :src="photo"
        alt=""
        class="chat__photo"
        width="800"
        height="800"
      >
      <div class="chat__messages">
        <p class="bubble">
          Great! Your message is ready, just choose where to send it.
        </p>
      </div>
    </div>

    <ContactChannels
      :subject="topic.label"
      :message="topic.message"
    />
  </div>
</template>

<style scoped>
.chat {
  display: grid;
  gap: 22px;
  max-width: 860px;
  padding: 32px;
  margin: 0 auto 28px;
  background-color: var(--back-color-2);
  border-radius: 16px;
}

.chat__row {
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

.chat__photo {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 50%;
}

.chat__messages {
  display: grid;
  gap: 6px;
  justify-items: start;
}

.bubble {
  padding: 11px 18px;
  margin: 0;
  font-size: 17px;
  line-height: 1.5;
  background-color: var(--back-color-2);
  border-radius: 18px;
}

.bubble:last-child {
  border-bottom-left-radius: 4px;
}

.bubble--reply {
  max-width: 480px;
  background-color: var(--chat-reply-back-color);
}

.bubble--reply:last-child {
  border-bottom-right-radius: 4px;
  border-bottom-left-radius: 18px;
}

.topics {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
}

.topic {
  position: relative;
  display: flex;
  gap: 7px;
  align-items: center;
  padding: 8px 16px;
  font-size: 15px;
  color: var(--text-color-0);
  border: 1px solid currentcolor;
  border-radius: 20px;
  transition: all 0.3s;
}

.topic:hover {
  background-color: var(--chat-reply-back-color);
}

.topic:has(:focus-visible) {
  outline: 2px solid var(--text-color-0);
  outline-offset: 2px;
}

.topic--active,
.topic--active:hover {
  color: var(--contact-button-color);
  background-color: var(--contact-button-back-color);
  border-color: var(--contact-button-back-color);
}

/* Room for two lines, so the page does not jump when the topic changes. */
.chat__reply {
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  min-height: 73px;
}

.reply-enter-active,
.reply-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}

.reply-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.reply-leave-to {
  opacity: 0;
}

@media (max-width: 650px) {
  .chat {
    padding: 20px 16px;
  }

  .chat__photo {
    width: 34px;
    height: 34px;
  }

  .bubble {
    padding: 10px 14px;
    font-size: 15px;
  }

  .topics {
    justify-content: flex-start;
  }

  .topic {
    padding: 7px 13px;
    font-size: 14px;
  }
}
</style>
