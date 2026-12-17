<script setup lang="ts">
import { HOME_PATH, NAVIGATION, SITE } from '~/config/site'

const route = useRoute()
const isScrolled = useScrolled()
const isMenuOpen = ref(false)

const isHome = computed(() => route.path === HOME_PATH)

/** Pages below a section, e.g. a project, belong to its menu item too. */
const isInSection = (path: string) => `${route.path}/`.startsWith(`${path}/`)

watch(() => route.path, () => {
  isMenuOpen.value = false
})
</script>

<template>
  <header class="header">
    <nav
      class="nav"
      :class="{ 'nav--stuck': isScrolled }"
      aria-label="Main"
      @keydown.esc="isMenuOpen = false"
    >
      <NuxtLink
        v-if="!isHome"
        :to="HOME_PATH"
        class="nav__logo"
      >
        <img
          src="/favicon.png"
          :alt="SITE.name"
          width="72"
          height="72"
        >
      </NuxtLink>

      <button
        type="button"
        class="nav__toggle"
        :aria-expanded="isMenuOpen"
        aria-controls="main-menu"
        aria-label="Open menu"
        data-magnetic
        @click="isMenuOpen = true"
      >
        <Icon name="bx:menu-alt-right" />
      </button>

      <div
        id="main-menu"
        class="nav__menu"
        :class="{ 'nav__menu--open': isMenuOpen }"
        @click.self="isMenuOpen = false"
      >
        <ul class="nav__list list-reset">
          <li class="nav__close">
            <button
              type="button"
              aria-label="Close menu"
              @click="isMenuOpen = false"
            >
              <Icon name="bx:x" />
            </button>
          </li>
          <li v-if="!isHome">
            <NuxtLink
              :to="HOME_PATH"
              class="nav__link"
              data-magnetic
            >
              Home
            </NuxtLink>
          </li>
          <li
            v-for="{ label, to } in NAVIGATION"
            :key="to"
          >
            <NuxtLink
              :to="to"
              class="nav__link"
              :class="{ 'nav__link--active': isInSection(to) }"
              data-magnetic
            >
              {{ label }}
            </NuxtLink>
          </li>
          <li>
            <ThemeSwitch />
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.header {
  height: 95px;
}

.nav {
  position: relative;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 20px 12px 3px 6px;
}

.nav--stuck {
  position: fixed;
  top: 0;
  padding: 9px 12px;
  background-color: var(--nav-back-color);
  box-shadow: 1px 0 13px var(--nav-border-color);
}

/* A filter on the bar itself would trap the full-screen menu inside it. */
.nav--stuck::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  content: '';
  backdrop-filter: blur(45px);
}

.nav__logo {
  padding: 5px 12px 5px 21px;
}

.nav__logo img {
  display: block;
  transition: width 0.3s, height 0.3s;
}

.nav--stuck .nav__logo {
  padding: 0;
}

.nav--stuck .nav__logo img {
  width: 30px;
  height: 30px;
}

.nav__menu {
  margin-left: auto;
}

.nav__list {
  display: flex;
  align-items: flex-start;
  padding: 0 5px;
}

.nav__link {
  display: flex;
  align-items: center;
  padding: 3px 9px;
  margin: 3px 0;
  font-weight: 600;
  color: var(--nav-color);
  border-bottom: 2px solid transparent;
  border-radius: 7px;
}

.nav__link:hover {
  color: var(--nav-hover-color);
}

.nav__link--active {
  background-color: var(--nav-back-active-color);
  border-bottom-color: var(--nav-border-active-color);
}

.nav__toggle,
.nav__close {
  display: none;
}

@media (max-width: 900px) {
  .nav__toggle,
  .nav__close button {
    padding: 0;
    font-size: 48px;
    line-height: 0;
    color: var(--text-color-1);
    background: none;
    border: 0;
  }

  .nav__toggle {
    display: block;
    align-self: flex-start;
    margin: 12px 12px 0 auto;
  }

  .nav--stuck .nav__toggle {
    margin: 0 0 0 auto;
    font-size: 30px;
  }

  .nav__close {
    display: block;
    align-self: flex-end;
  }

  .nav__close button {
    font-size: 36px;
  }

  .nav__menu {
    position: fixed;
    inset: 0;
    visibility: hidden;
    background-color: var(--nav-menu-back-color);
    opacity: 0;
    transition: opacity 0.3s, visibility 0.3s;
  }

  .nav__menu--open {
    visibility: visible;
    opacity: 1;
  }

  .nav__list {
    position: absolute;
    top: 0;
    right: 0;
    flex-direction: column;
    gap: 6px;
    width: 200px;
    height: 100%;
    padding: 12px;
    overflow-y: auto;
    background-color: var(--nav-menu-ul-back-color);
    box-shadow: 1px 0 13px var(--nav-menu-ul-shadow-color);
    transform: translateX(100%);
    transition: transform 0.3s ease-in-out;
  }

  .nav__menu--open .nav__list {
    transform: none;
  }

  .nav__list li:not(.nav__close) {
    width: 100%;
  }

  .nav__link {
    padding: 12px 9px;
  }
}
</style>
