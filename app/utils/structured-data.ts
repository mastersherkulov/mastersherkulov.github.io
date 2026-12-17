import type { Profile, Project } from '#shared/types/profile'
import { pageUrl, projectPath } from '#shared/utils/paths'
import { HIRE_URL, SITE, SOCIAL_LINKS } from '~/config/site'
import type { Faq } from '~/utils/faq'

/** Builders of schema.org nodes. Nodes refer to each other by `@id`. */

export interface Crumb {
  name: string
  path: string
}

const personId = (siteUrl: string) => `${siteUrl}/#person`
const organization = (name: string) => ({ '@type': 'Organization', name })

export function buildPerson(profile: Profile, siteUrl: string) {
  const currentEmployer = profile.employers
    .find(({ positions }) => positions.some(({ isCurrent }) => isCurrent))

  return {
    '@type': 'Person',
    '@id': personId(siteUrl),
    'name': profile.fullName,
    'alternateName': SITE.name,
    'description': profile.bio,
    'jobTitle': profile.professions,
    'url': pageUrl('/', siteUrl),
    'image': new URL(profile.photo, siteUrl).href,
    'email': SITE.email,
    'homeLocation': { '@type': 'Place', 'name': SITE.location },
    'sameAs': [...SOCIAL_LINKS.map(({ url }) => url), HIRE_URL],
    'knowsAbout': profile.skills.map(({ name }) => name),
    'alumniOf': profile.educations.map(({ institution }) => ({
      '@type': 'EducationalOrganization',
      'name': institution,
    })),
    ...(currentEmployer && { worksFor: organization(currentEmployer.name) }),
  }
}

export function buildWebsite(siteUrl: string) {
  return {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    'name': SITE.name,
    'url': pageUrl('/', siteUrl),
    'inLanguage': 'en',
    'author': { '@id': personId(siteUrl) },
  }
}

/** Adds the certificates and awards to the person described by `buildPerson`. */
export function buildCredentials({ fullName, awards }: Profile, siteUrl: string) {
  return {
    '@type': 'Person',
    '@id': personId(siteUrl),
    'name': fullName,
    'hasCredential': awards.map(({ name, organization: issuer, credentialId, issuedDate, url }) => ({
      '@type': 'EducationalOccupationalCredential',
      name,
      'recognizedBy': organization(issuer),
      ...(credentialId && { identifier: credentialId }),
      ...(issuedDate && { dateCreated: issuedDate }),
      ...(url && { url }),
    })),
  }
}

export function buildProject(project: Project, siteUrl: string) {
  return {
    '@type': 'CreativeWork',
    'name': project.name,
    'url': pageUrl(projectPath(project), siteUrl),
    'dateCreated': project.startDate,
    'dateModified': project.updatedAt,
    'creator': { '@id': personId(siteUrl) },
    'keywords': project.skills.map(({ name }) => name),
    'image': project.photos.map(photo => new URL(photo, siteUrl).href),
    ...(project.description && { description: project.description }),
    ...(project.url && { sameAs: project.url }),
  }
}

export function buildProjectList(name: string, projects: Project[], siteUrl: string) {
  return {
    '@type': 'ItemList',
    name,
    'numberOfItems': projects.length,
    'itemListElement': projects.map((project, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': project.name,
      'url': pageUrl(projectPath(project), siteUrl),
    })),
  }
}

export function buildProfilePage({ fullName }: Profile, siteUrl: string) {
  return {
    '@type': 'ProfilePage',
    'mainEntity': { '@type': 'Person', '@id': personId(siteUrl), 'name': fullName },
  }
}

export function buildFaqPage(faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    'mainEntity': faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      'name': question,
      'acceptedAnswer': { '@type': 'Answer', 'text': answer },
    })),
  }
}

export function buildBreadcrumbs(crumbs: Crumb[], siteUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    'itemListElement': crumbs.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      name,
      'item': pageUrl(path, siteUrl),
    })),
  }
}
