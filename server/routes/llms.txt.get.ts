import { pageUrl, projectPath } from '#shared/utils/paths'
import { HIRE_URL, SITE } from '~/config/site'

/** Plain-text summary of the site for AI assistants, see https://llmstxt.org. */
export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig().public
  const { fullName, bio, professions, skills, employers, projects } = await getProfile()
  const toUrl = (path: string) => pageUrl(path, siteUrl)
  const withNote = (text: string, note: string) => note ? `${text}: ${note}` : text

  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return [
    `# ${fullName} (${SITE.name})`,
    '',
    `> ${professions.join(', ')}. ${SITE.location}.`,
    '',
    bio,
    '',
    '## Pages',
    '',
    `- [About](${toUrl('/about')}): biography, questions and answers`,
    `- [Portfolio](${toUrl('/portfolio')}): all projects`,
    `- [Employment](${toUrl('/employment')}): ${employers.map(({ name }) => name).join(', ')}`,
    `- [Education](${toUrl('/education')}): education, certificates and awards`,
    `- [Skills](${toUrl('/skills')}): ${skills.map(({ name }) => name).join(', ')}`,
    `- [Contact](${toUrl('/contact')}): Telegram, e-mail and hiring`,
    '',
    '## Projects',
    '',
    ...projects.map(project =>
      withNote(`- [${project.name}](${toUrl(projectPath(project))})`, project.description.replace(/\s+/g, ' '))),
    '',
    '## Contact',
    '',
    `- E-mail: ${SITE.email}`,
    `- Telegram: https://t.me/${SITE.telegram}`,
    `- Hire: ${HIRE_URL}`,
    '',
  ].join('\n')
})
