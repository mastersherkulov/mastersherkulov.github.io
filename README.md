# mastersherkulov.github.io

Portfolio of Farrukh (Master) Sherkulov. A static [Nuxt 4](https://nuxt.com) site whose
content comes from the Portfly profile API.

## Getting started

Requires Node.js 22.22.3 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command           | Purpose                                     |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Development server                          |
| `npm run build`   | Generates the static site in `.output/public` |
| `npm run preview` | Serves the generated site                   |
| `npm run check`   | Lint, type check and unit tests             |

Settings are optional environment variables, see [.env.example](.env.example).

## How data flows

```
Portfly API ──► server/utils/portfly.ts ──► profile-mapper.ts ──► /api/profile.json ──► useProfile() ──► pages
Portfly media ─────────────────────────► server/routes/media ──► /media/**
```

The browser only talks to this site. `/api/profile.json` and `/media/**` proxy the upstream
source during development, and `npm run build` saves their responses as static files.
Profile changes therefore appear after the next build; the deploy workflow runs one every hour.

## Structure

```
app/
  components/   UI, grouped by feature
  composables/  Stateful logic (profile, SEO, cursor, tag sphere, typewriter)
  config/       Content the API does not provide: navigation, contacts, hobbies, skill icons
  pages/        Routes
  utils/        Pure helpers
server/         Upstream client, mapper, media proxy, sitemap, robots.txt and llms.txt
shared/         Types and helpers used by both sides
test/           Unit tests
```

To give a new skill its icon and group, add its slug to [app/config/skills.ts](app/config/skills.ts).

## Deployment

[deploy.yml](.github/workflows/deploy.yml) publishes `main` to GitHub Pages. In the repository
settings, set **Pages → Source** to **GitHub Actions**. The site is served from
`mastersherkulov.com` (**Pages → Custom domain**). Yandex.Metrika and Google Analytics are enabled
by the optional `METRIKA_ID` and `GA_ID` repository variables.
