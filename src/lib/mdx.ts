import fs from 'fs'
import path from 'path'

import matter from 'gray-matter'

import type { BlogPost, BlogPostFrontmatter } from '@/types'

const BLOG_DIR = path.join(process.cwd(), 'src/content/blog')

export function estimateReadingMinutes(content: string): number {
  const text = content
    .replace(/```[\s\S]*?```/g,'')
    .replace(/<[^>]+>/g,'')
    .replace(/^(import|export)\s.*$/gm,'')
  const cjk = (text.match(/[\u2e80-\u9fff\uf900-\ufaff]/g) ?? []).length
  const words = (text.replace(/[\u2e80-\u9fff\uf900-\ufaff]/g,'').match(/[A-Za-z0-9]+/g) ?? [])
    .length
  return Math.max(1, Math.round(cjk / 400 + words / 200))
}

export function getAllPosts(locale: 'zh' | 'en' = 'zh'): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return []

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.mdx') && !f.endsWith('.en.mdx'))

  return files
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, '')
      const en = path.join(BLOG_DIR, `${slug}.en.mdx`)
      const source = locale === 'en' && fs.existsSync(en) ? en : path.join(BLOG_DIR, filename)
      const { data, content } = matter(fs.readFileSync(source, 'utf8'))
      return {
        slug,
        frontmatter: data as BlogPostFrontmatter,
        readingMinutes: estimateReadingMinutes(content),
      }
    })
    .filter((post) => !post.frontmatter.hidden)
    .sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime())
}

export function getPostBySlug(
  slug: string,
  locale: 'zh' | 'en' = 'zh'
): {
  frontmatter: BlogPostFrontmatter
  content: string
  readingMinutes: number
  lang: 'zh' | 'en'
} | null {
  const enPath = path.join(BLOG_DIR, `${slug}.en.mdx`)
  const useEn = locale === 'en' && fs.existsSync(enPath)
  const filePath = useEn ? enPath : path.join(BLOG_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  return {
    frontmatter: data as BlogPostFrontmatter,
    content,
    readingMinutes: estimateReadingMinutes(content),
    lang: useEn ? 'en' : 'zh',
  }
}

const CASE_DIR = path.join(process.cwd(), 'src/content/projects')

export interface CaseSection {
  title: string
  body: string
}

export function splitSections(content: string): CaseSection[] {
  const sections: CaseSection[] = []
  let fence = false
  let current: { title: string; lines: string[] } | null = null
  for (const line of content.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence
    const heading = !fence && line.match(/^## +(.+?)\s*$/)
    if (heading) {
      if (current) sections.push({ title: current.title, body: current.lines.join('\n').trim() })
      current = { title: heading[1], lines: [] }
    } else if (current) {
      current.lines.push(line)
    }
  }
  if (current) sections.push({ title: current.title, body: current.lines.join('\n').trim() })
  return sections
}

export function getCaseStudy(
  slug: string,
  locale: 'zh' | 'en' = 'zh'
): { sections: CaseSection[]; lang: 'zh' | 'en' } | null {
  const enPath = path.join(CASE_DIR, `${slug}.en.mdx`)
  const useEn = locale === 'en' && fs.existsSync(enPath)
  const filePath = useEn ? enPath : path.join(CASE_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const { content } = matter(fs.readFileSync(filePath, 'utf8'))
  const sections = splitSections(content)
  return sections.length ? { sections, lang: useEn ? 'en' : 'zh' } : null
}
