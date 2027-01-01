import type { APIRoute } from 'astro'
import siteMetadata from '../lib/siteMetadata'
import {
  getCategoryCounts,
  getPostCategory,
  getPostUrl,
  getPublishedPosts,
  getTagCounts,
  slugify,
} from '../lib/posts'

export const prerender = true

interface SitemapEntry {
  url: string
  lastModified?: string
  changeFrequency: 'weekly' | 'monthly'
  priority: number
}

export const GET: APIRoute = async () => {
  const siteUrl = siteMetadata.siteUrl
  const posts = await getPublishedPosts()

  const blogRoutes: SitemapEntry[] = posts.map((post) => ({
    url: getPostUrl(post),
    lastModified: (post.data.lastmod || post.data.date).toISOString(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const tagCounts = getTagCounts(posts)
  const tagRoutes: SitemapEntry[] = Object.keys(tagCounts)
    .filter((tag) => tagCounts[tag] >= 3)
    .map((tag) => {
      const tagSlug = slugify(tag)
      const tagPosts = posts.filter((post) =>
        (post.data.tags || []).some((t) => slugify(t) === tagSlug)
      )
      const latest = tagPosts.reduce<Date>(
        (acc, p) => {
          const d = p.data.lastmod || p.data.date
          return d > acc ? d : acc
        },
        tagPosts[0]?.data.lastmod || tagPosts[0]?.data.date || new Date()
      )

      return {
        url: `${siteUrl}/tags/${tagSlug}`,
        lastModified: latest.toISOString(),
        changeFrequency: 'weekly',
        priority: 0.7,
      }
    })

  const categoryCounts = getCategoryCounts(posts)
  const categoryRoutes: SitemapEntry[] = Object.keys(categoryCounts)
    .filter((cat) => categoryCounts[cat] >= 3)
    .map((cat) => {
      const catSlug = slugify(cat)
      const catPosts = posts.filter((post) => slugify(getPostCategory(post)) === catSlug)
      const latest = catPosts.reduce<Date>(
        (acc, p) => {
          const d = p.data.lastmod || p.data.date
          return d > acc ? d : acc
        },
        catPosts[0]?.data.lastmod || catPosts[0]?.data.date || new Date()
      )

      return {
        url: `${siteUrl}/topics/${catSlug}`,
        lastModified: latest.toISOString(),
        changeFrequency: 'weekly',
        priority: 0.7,
      }
    })

  const staticRoutes: SitemapEntry[] = [
    { path: '', changeFrequency: 'weekly' as const, priority: 1.0 },
    { path: 'blog', changeFrequency: 'weekly' as const, priority: 0.9 },
    { path: 'topics', changeFrequency: 'weekly' as const, priority: 0.9 },
    { path: 'ebook', changeFrequency: 'monthly' as const, priority: 0.9 },
    { path: 'about', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: 'projects', changeFrequency: 'monthly' as const, priority: 0.6 },
    { path: 'newsletter', changeFrequency: 'monthly' as const, priority: 0.5 },
    { path: 'contact', changeFrequency: 'monthly' as const, priority: 0.5 },
    { path: 'privacy-policy', changeFrequency: 'monthly' as const, priority: 0.3 },
    { path: 'terms-and-conditions', changeFrequency: 'monthly' as const, priority: 0.3 },
  ].map((route) => ({
    url: route.path ? `${siteUrl}/${route.path}` : `${siteUrl}/`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  const allEntries = [...staticRoutes, ...blogRoutes, ...tagRoutes, ...categoryRoutes]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.url}</loc>${entry.lastModified ? `\n    <lastmod>${entry.lastModified}</lastmod>` : ''}
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
