/** The API returns a flat skill list, so grouping and icons are defined here. */

export const SKILL_GROUPS = [
  'Programming Languages',
  'Frameworks',
  'Databases',
  'GIS',
  'Technologies',
] as const

/** Levels of the API, from the lowest. */
export const SKILL_LEVELS = ['beginner', 'intermediate', 'advanced', 'expert']

export type SkillGroupName = (typeof SKILL_GROUPS)[number]

export interface SkillMeta {
  icon: string
  /** Brand colour for logos that are drawn in a single colour. */
  color?: string
  group: SkillGroupName
}

/** Used for skills added to the profile before they are described below. */
export const DEFAULT_SKILL_META: SkillMeta = { icon: 'bx:code-block', group: 'Technologies' }

export const SKILL_META: Record<string, SkillMeta> = {
  'cpp': { icon: 'devicon:cplusplus', group: 'Programming Languages' },
  'csharp': { icon: 'devicon:csharp', group: 'Programming Languages' },
  'css': { icon: 'devicon:css3', group: 'Programming Languages' },
  'dart': { icon: 'devicon:dart', group: 'Programming Languages' },
  'html': { icon: 'devicon:html5', group: 'Programming Languages' },
  'java': { icon: 'devicon:java', group: 'Programming Languages' },
  'javascript': { icon: 'devicon:javascript', group: 'Programming Languages' },
  'python': { icon: 'devicon:python', group: 'Programming Languages' },

  'codeigniter': { icon: 'simple-icons:codeigniter', color: '#ee4323', group: 'Frameworks' },
  'django': { icon: 'simple-icons:django', color: '#44b78b', group: 'Frameworks' },
  'fastapi': { icon: 'devicon:fastapi', group: 'Frameworks' },
  'flutter': { icon: 'devicon:flutter', group: 'Frameworks' },
  'jquery': { icon: 'devicon:jquery', group: 'Frameworks' },
  'nuxt-js': { icon: 'devicon:nuxt', group: 'Frameworks' },
  'vue-js': { icon: 'devicon:vuejs', group: 'Frameworks' },

  'microsoft-access': { icon: 'simple-icons:microsoftaccess', color: '#c4484f', group: 'Databases' },
  'mysql': { icon: 'devicon:mysql', group: 'Databases' },
  'oracle-database': { icon: 'devicon:oracle', group: 'Databases' },
  'postgresql': { icon: 'devicon:postgresql', group: 'Databases' },
  'redis': { icon: 'devicon:redis', group: 'Databases' },
  'sqlite': { icon: 'devicon:sqlite', group: 'Databases' },

  'arcgis': { icon: 'simple-icons:arcgis', color: '#2c7ac3', group: 'GIS' },
  'gis': { icon: 'bx:map', color: '#ea4335', group: 'GIS' },
  'leaflet-js': { icon: 'simple-icons:leaflet', color: '#4caf2a', group: 'GIS' },
  'postgis': { icon: 'devicon:postgresql', group: 'GIS' },
  'qgis': { icon: 'simple-icons:qgis', color: '#589632', group: 'GIS' },

  'adobe-photoshop': { icon: 'devicon:photoshop', group: 'Technologies' },
  'ci-cd': { icon: 'devicon:githubactions', group: 'Technologies' },
  'docker': { icon: 'devicon:docker', group: 'Technologies' },
  'figma': { icon: 'devicon:figma', group: 'Technologies' },
  'git': { icon: 'devicon:git', group: 'Technologies' },
  'linux': { icon: 'logos:linux-tux', group: 'Technologies' },
  'nginx': { icon: 'devicon:nginx', group: 'Technologies' },
  'postman': { icon: 'devicon:postman', group: 'Technologies' },
  'ubuntu': { icon: 'devicon:ubuntu', group: 'Technologies' },
  'visual-studio-code': { icon: 'devicon:vscode', group: 'Technologies' },
}
