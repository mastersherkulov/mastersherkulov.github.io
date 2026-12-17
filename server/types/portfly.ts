/** Response shapes of the Portfly API, limited to the fields this site uses. */

export interface PortflyTerm {
  slug: string
  name: string
}

export interface PortflyCountry {
  name: string
}

export interface PortflyExperience {
  id: number
  title: string
  company: string
  country: PortflyCountry | null
  start_date: string
  end_date: string | null
  is_current: boolean
  tasks: string[]
  skills: PortflyTerm[]
}

export interface PortflyEducation {
  id: number
  institution: string
  degree: string
  field_of_study: string
  country: PortflyCountry | null
  start_year: number
  end_year: number | null
}

export interface PortflyProject {
  id: number
  name: string
  desc: string
  url: string
  profession: PortflyTerm | null
  start_date: string
  updated_at: string
  is_draft: boolean
  in_cv: boolean
  skills: PortflyTerm[]
  cover: string | null
  photos: { photo: string, order: number }[]
}

export interface PortflyAward {
  id: number
  kind: string
  name: string
  organization: string
  photo: string | null
  credential_id: string
  skills: PortflyTerm[]
  issued_date: string | null
  url: string
}

export interface PortflyProfile {
  user: {
    full_name: string
    photo: string
  }
  bio: string
  professions: PortflyTerm[]
  skills: { skill: PortflyTerm, level: string, years: number | null }[]
  experiences: PortflyExperience[]
  educations: PortflyEducation[]
  projects: PortflyProject[]
  awards: PortflyAward[]
}
