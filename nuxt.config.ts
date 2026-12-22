/** `/skills` and `/skills/` are saved to the same file, so only the latter is generated. */
const isDuplicateOfDirectory = (route: string) => !route.endsWith('/') && !/\.\w+$/.test(route)

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/icon', '@nuxtjs/color-mode'],

  // Folders only group components; names stay short: `components/home/TagSphere` → `<TagSphere>`.
  components: [{ path: '~/components', pathPrefix: false }],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s - Master Sherkulov',
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/favicon.png' },
      ],
    },
  },

  css: [
    '@fontsource/poppins/latin-400.css',
    '@fontsource/poppins/latin-ext-400.css',
    '@fontsource/poppins/latin-600.css',
    '@fontsource/poppins/latin-ext-600.css',
    '~/assets/css/tokens.css',
    '~/assets/css/base.css',
  ],

  colorMode: {
    preference: 'system',
    fallback: 'light',
    dataValue: 'theme',
    storageKey: 'theme',
  },

  runtimeConfig: {
    // Server-only: the upstream data source is never exposed to the browser.
    portfly: {
      apiUrl: 'https://api.portfly.me',
      mediaUrl: 'https://portfly.me',
      username: 'sherkulov',
    },
    public: {
      siteUrl: 'https://mastersherkulov.com',
      metrikaId: '',
      gaId: '',
    },
  },

  experimental: {
    defaults: {
      // GitHub Pages serves directories, so linking with a slash avoids redirects.
      nuxtLink: { trailingSlash: 'append' },
    },
  },

  compatibilityDate: '2026-12-01',

  nitro: {
    preset: 'github_pages',
    prerender: {
      crawlLinks: true,
      failOnError: true,
      ignore: [isDuplicateOfDirectory],
      routes: ['/', '/api/profile.json', '/robots.txt', '/sitemap.xml', '/llms.txt'],
    },
  },

  eslint: {
    config: { stylistic: true },
  },

  icon: {
    mode: 'svg',
    // Used in development only, for icons added while the server runs. The generated site bundles them all.
    provider: 'server',
    fallbackToApi: false,
    clientBundle: {
      scan: { globInclude: ['app/**/*.{vue,ts}'], globExclude: [] },
      sizeLimitKb: 512,
    },
  },
})
