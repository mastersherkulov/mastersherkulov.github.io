/** Content that the profile API does not provide. */

export const SITE = {
  name: 'Master Sherkulov',
  location: 'Uzbekistan, Tashkent',
  email: 'info@mastersherkulov.com',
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

export const TELEGRAM_CONTACTS = [
  { label: 'Telegram', handle: 'farrukhsherkulov', icon: 'bxs:conversation' },
  { label: 'Telegram BOT', handle: 'mastersherkulovbot', icon: 'bxs:bot' },
] as const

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
