<template>
  <div class="greeting">
    <span class="greeting__face">
      <Icon
        name="bxs:smile"
        class="greeting__smile"
      />
      <Icon
        name="bxs:wink-smile"
        class="greeting__wink"
      />
    </span>
    <h3 class="greeting__title">
      Thank You
    </h3>
    <p class="greeting__text">
      Do You Have Any Questions?
    </p>
  </div>
</template>

<style scoped>
.greeting {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 336px;
  text-align: center;
  background-color: var(--greeting-back-color);
  border-radius: 9px;
}

.greeting__face {
  position: relative;
  font-size: 121px;
  line-height: 0;
}

.greeting__wink {
  position: absolute;
  inset: 0;
  color: var(--text-color-0);
  opacity: 0;
  transition: opacity 0.6s;
}

.greeting:hover .greeting__wink {
  opacity: 1;
}

.greeting__title {
  margin: 18px 0 5px;
  font-size: 36px;
}

.greeting__text {
  margin: 0;
  color: var(--text-color-2);
}
</style>
