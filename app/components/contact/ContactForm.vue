<script setup lang="ts">
import { SITE } from '~/config/site'

const message = reactive<ContactMessage>({ fullName: '', email: '', message: '' })
const isSubmitted = ref(false)

function openMailApp() {
  window.location.href = buildMailtoUrl(SITE.email, message)
  isSubmitted.value = true
}
</script>

<template>
  <form
    class="form"
    @submit.prevent="openMailApp"
  >
    <label class="form__field">
      Full Name
      <input
        v-model.trim="message.fullName"
        type="text"
        name="name"
        autocomplete="name"
        maxlength="300"
        required
      >
    </label>
    <label class="form__field">
      E-mail
      <input
        v-model.trim="message.email"
        type="email"
        name="email"
        autocomplete="email"
        required
      >
    </label>
    <label class="form__field form__field--wide">
      Message
      <textarea
        v-model.trim="message.message"
        name="message"
        required
      />
    </label>
    <p
      class="form__status"
      role="status"
    >
      <template v-if="isSubmitted">
        Your mail app should open with the message ready to send.
      </template>
    </p>
    <div class="form__actions">
      <a
        :href="`mailto:${SITE.email}`"
        class="btn"
        data-magnetic
      >
        <Icon name="bx:mail-send" /> via <b>E-Mail</b>
      </a>
      <button
        type="submit"
        class="btn"
        data-magnetic
      >
        Send Message
      </button>
    </div>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px 20px;
}

.form__field {
  font-size: 18px;
}

.form__field--wide,
.form__status,
.form__actions {
  grid-column: 1 / -1;
}

.form__field input,
.form__field textarea {
  display: block;
  width: 100%;
  padding: 13px;
  margin-top: 6px;
  font-size: 20px;
  color: var(--contact-input-color);
  background-color: var(--contact-input-back-color);
  border: 1.8px solid var(--contact-input-border-color);
  border-radius: 5px;
}

.form__field textarea {
  height: 155px;
  resize: vertical;
}

.form__field input:focus,
.form__field textarea:focus {
  border-color: var(--contact-input-border-hover-color);
  outline: none;
}

.form__status {
  margin: 0;
  font-size: 14px;
  color: var(--text-color-2);
}

.form__status:empty {
  display: none;
}

.form__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: flex-end;
}

.form__actions .iconify {
  font-size: x-large;
}

@media (max-width: 900px) {
  .form {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 650px) {
  .form__actions .btn {
    width: 100%;
  }
}
</style>
