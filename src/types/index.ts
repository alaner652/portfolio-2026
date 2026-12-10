export type WorkStatus = 'live' | 'open' | 'idle'

export const PROJECT_CATEGORIES = ['資安', 'Web', 'AI', '工具', '遊戲'] as const
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export interface NavLink {
  label: string
  href: string
}

export interface WorkItem {
  slug: string
  status: string
  tone: WorkStatus
  category: ProjectCategory
  title: string
  description: string
  highlights?: string[]
  lessons?: string[]
  result?: string
  metrics?: string[]
  link?: string
  demo?: string
  preview?: string
  video?: string
  gallery?: string[]
  card?: boolean
  coverTone?: 'light' 
  featured?: boolean
}

export interface EducationItem {
  period: string
  school: string
  program: string
  note?: string
}

/** One line in the about page's records: a disclosed vulnerability or an award. */
export interface RecordEntry {
  date: string
  kind: string
  title: string
  detail: string
  href: string
}

export interface JourneyEntry {
  period: string
  track: string
  title: string
  detail: string
  current?: boolean
  milestone?: boolean
}

export interface Photo {
  src: string
  width: number
  height: number
  alt: string
}

export interface Offer {
  verb: string
  label: string
  description: string
}

export interface HireService {
  label: string
  description: string
  deliverable: string
  examples?: string[]
}

export interface HireReview {
  name: string
  text: string
  image: string
  width: number
  height: number
}

export interface HireReceipt {
  image: string
  width: number
  height: number
  amount: string
  who: string
  month: number
  day: number
  memo?: string
}

export interface HireStep {
  label: string
  description: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

export interface BlogPostFrontmatter {
  title: string
  date: string
  description: string
  tags?: string[]
  wide?: boolean
  hidden?: boolean
}

export interface BlogPost {
  slug: string
  frontmatter: BlogPostFrontmatter
  readingMinutes: number
}

export interface SiteConfig {
  name: string
  handle: string
  url: string
  github: string
  email: string
  linkedin?: string
  instagram?: string
  threads?: string
  discord?: string
  avatar?: string
  heroPhoto?: string
  description: string
  location: string
  timezone: string
  copyright: string
}
