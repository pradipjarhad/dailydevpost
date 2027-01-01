import { getCollection, type CollectionEntry } from 'astro:content'
import readingTime from 'reading-time'
import GithubSlugger from 'github-slugger'
import siteMetadata from '../lib/siteMetadata'

const SCHEDULED_POST_PUBLISH_HOUR = 7 // 7 AM UTC

export type PostEntry = CollectionEntry<'posts'>
export type AuthorEntry = CollectionEntry<'authors'>

export interface CorePost {
  slug: string
  path: string
  url: string
  category: string
  title: string
  date: string
  lastmod?: string
  tags: string[]
  summary?: string
  thumbnail?: string
  thumbnailAlt?: string
  images?: string | string[]
  authors?: string[]
  layout?: string
  readingTime: {
    text: string
    minutes: number
    time: number
    words: number
  }
}

export function getPostSlug(post: PostEntry): string {
  if (post.data.slug) {
    return post.data.slug.split('/').pop()!
  }
  return post.id.replace(/\\/g, '/').split('/').pop()!.replace(/\.mdx?$/, '')
}

export function getPostPath(post: PostEntry): string {
  return `blog/${getPostSlug(post)}`
}

export function getPostUrl(post: PostEntry): string {
  return `${siteMetadata.siteUrl}/blog/${getPostSlug(post)}`
}

export function getPostCategory(post: PostEntry): string {
  const sourcePath = (post.filePath || post.id).replace(/\\/g, '/')
  const parts = sourcePath.split('/')
  return parts.length > 1 ? parts[parts.length - 2] : ''
}

export function getReadingTime(post: PostEntry) {
  return readingTime(post.body || '')
}

export function slugify(text: string): string {
  return new GithubSlugger().slug(text)
}

export function formatDate(date: string | Date, locale = siteMetadata.locale): string {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }
  return new Date(date).toLocaleDateString(locale, options)
}

export function toCorePost(post: PostEntry): CorePost {
  const slug = getPostSlug(post)
  return {
    slug,
    path: `blog/${slug}`,
    url: `${siteMetadata.siteUrl}/blog/${slug}`,
    category: getPostCategory(post),
    title: post.data.title,
    date: post.data.date.toISOString(),
    lastmod: post.data.lastmod?.toISOString(),
    tags: post.data.tags || [],
    summary: post.data.summary,
    thumbnail: post.data.thumbnail,
    thumbnailAlt: post.data.thumbnailAlt,
    images: post.data.images,
    authors: post.data.authors,
    layout: post.data.layout,
    readingTime: getReadingTime(post),
  }
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const allPosts = await getCollection('posts')
  const isProd = import.meta.env.PROD

  const today = new Date()
  today.setUTCHours(SCHEDULED_POST_PUBLISH_HOUR, 0, 0, 0)

  const filtered = allPosts.filter((post) => {
    if (isProd && post.data.draft === true) {
      return false
    }
    if (isProd) {
      const postDate = new Date(post.data.date)
      postDate.setUTCHours(SCHEDULED_POST_PUBLISH_HOUR, 0, 0, 0)
      if (postDate > today) {
        return false
      }
    }
    return true
  })

  return filtered.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export function getTagCounts(posts: PostEntry[]): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const post of posts) {
    for (const tag of post.data.tags || []) {
      const formatted = slugify(tag)
      counts[formatted] = (counts[formatted] || 0) + 1
    }
  }
  return counts
}

export function getCategoryCounts(posts: PostEntry[]): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const post of posts) {
    const category = getPostCategory(post)
    if (category) {
      const formatted = slugify(category)
      counts[formatted] = (counts[formatted] || 0) + 1
    }
  }
  return counts
}

export function getRelatedPosts(
  currentPost: PostEntry,
  allPosts: PostEntry[],
  limit = 2
): PostEntry[] {
  const currentSlug = getPostSlug(currentPost)
  const currentCategory = getPostCategory(currentPost)
  const currentTags = currentPost.data.tags || []

  return allPosts
    .filter((p) => getPostSlug(p) !== currentSlug)
    .map((p) => {
      const tagMatchCount = (p.data.tags || []).filter((t) => currentTags.includes(t)).length
      const categoryMatch = getPostCategory(p) === currentCategory ? 1 : 0
      const score = tagMatchCount * 2 + categoryMatch
      return { post: p, score }
    })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || b.post.data.date.getTime() - a.post.data.date.getTime()
    )
    .slice(0, limit)
    .map((item) => item.post)
}
