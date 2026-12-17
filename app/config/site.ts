/** Content that the profile API does not provide. */

export const SITE = {
  name: 'Master Sherkulov',
  location: 'Uzbekistan, Tashkent',
  email: 'mastersherkulov@gmail.com',
  telegram: 'farrukhsherkulov',
} as const

export const HOME_PATH = '/'

export const NAVIGATION = [
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Employment', to: '/employment' },
  { label: 'Education', to: '/education' },
  { label: 'Skills', to: '/skills' },
  { label: 'Contact', to: '/contact' },
] as const

export const SOCIAL_LINKS = [
  { label: 'Twitter', icon: 'bxl:twitter', url: 'https://twitter.com/mastersherkulov' },
  { label: 'Facebook', icon: 'bxl:facebook', url: 'https://facebook.com/mastersherkulov1' },
  { label: 'Instagram', icon: 'bxl:instagram', url: 'https://instagram.com/mastersherkulov/' },
  { label: 'Telegram', icon: 'bxl:telegram', url: 'https://telegram.me/mastersherkulov' },
  { label: 'LinkedIn', icon: 'bxl:linkedin', url: 'https://linkedin.com/in/mastersherkulov/' },
  { label: 'GitHub', icon: 'bxl:github', url: 'https://github.com/mastersherkulov' },
  { label: 'YouTube', icon: 'bxl:youtube', url: 'https://youtube.com/@mastersherkulov' },
] as const

export const HIRE_URL = 'https://portfly.me/@sherkulov'

/** Ready-made messages a visitor can start the conversation with. */
export const CONTACT_TOPICS = [
  {
    label: 'New project',
    icon: 'bxs:rocket',
    message: 'Hi Farrukh! I have a project in mind and would like to discuss it with you.',
  },
  {
    label: 'Job offer',
    icon: 'bxs:briefcase',
    message: 'Hi Farrukh! We are looking for a developer and I think you would be a great fit.',
  },
  {
    label: 'Question',
    icon: 'bxs:help-circle',
    message: 'Hi Farrukh! I have a question about your work. Do you have a minute?',
  },
  {
    label: 'Just saying hi',
    icon: 'bxs:hand',
    message: 'Hi Farrukh! I came across your portfolio and just wanted to say hello.',
  },
] as const

/**
 * Order of the featured projects, by slug. Which projects are featured is decided on Portfly ("in CV");
 * the ones not named here follow in the order of the API.
 */
export const FEATURED_PROJECTS = ['sellproduct', 'portfly']

/** Projects that came out of a job: the task as worded on Portfly → slug of the project. */
export const TASK_PROJECTS: Record<string, string> = {
  'Real Geoinformation System (R-GIS)': 'rgis',
  'Pasture land monitoring system (GIS system)': 'pasture-monitoring-system',
  'Uzdavyerloyiha official website': 'uzdavyerloyiha-uz',
}

export const INTRO_PHRASES = [
  'Hi. I’m Master Sherkulov, a web/mobile developer.',
  'I love to create amazing web apps and mobile apps.',
  'I create useful applications for your business.',
  'I share my thoughts and experiences with you on my portfolio and social pages.',
]

export const HOBBIES = [
  { label: 'Write', icon: 'bxs:pen' },
  { label: 'Weightlifting', icon: 'bx:dumbbell' },
  { label: 'Puzzles', icon: 'bxs:extension' },
  { label: 'Teaching', icon: 'bx:chalkboard' },
  { label: 'Photography', icon: 'bxs:camera' },
  { label: 'Travel', icon: 'bxs:plane-alt' },
  { label: 'Business', icon: 'bxs:business' },
  { label: 'Invention', icon: 'bx:code-alt' },
] as const
