export interface Category {
  slug: string
  name: string
}

export interface Skill {
  slug: string
  name: string
}

export interface RatedSkill extends Skill {
  /** Proficiency as named by the API, e.g. "expert". */
  level: string
  /** Years of experience. */
  years: number | null
}

export interface Position {
  id: number
  title: string
  tasks: string[]
  skills: Skill[]
  startDate: string
  endDate: string | null
  isCurrent: boolean
}

export interface Employer {
  name: string
  country: string
  positions: Position[]
}

export interface Education {
  id: number
  institution: string
  degree: string
  fieldOfStudy: string
  country: string
  startYear: number
  endYear: number | null
}

export interface Project {
  id: number
  slug: string
  name: string
  /** Name without the tagline, e.g. "Portfly" for "Portfly — Freelance Platform". */
  shortName: string
  description: string
  url: string | null
  startDate: string
  updatedAt: string
  /** Marked on Portfly as part of the CV; such projects are shown first. */
  inCv: boolean
  category: Category
  skills: Skill[]
  cover: string | null
  photos: string[]
}

export interface Award {
  id: number
  /** Type chosen on Portfly, e.g. "cert" or "award". */
  kind: string
  name: string
  organization: string
  photo: string | null
  /** Number given by the issuer. */
  credentialId: string | null
  issuedDate: string | null
  skills: Skill[]
  /** Page where the issuer confirms the award. */
  url: string | null
}

export interface Profile {
  fullName: string
  photo: string
  bio: string
  professions: string[]
  skills: RatedSkill[]
  employers: Employer[]
  educations: Education[]
  projects: Project[]
  awards: Award[]
}
