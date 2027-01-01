import rss from '@astrojs/rss'
import type { APIRoute } from 'astro'
import siteMetadata from '../lib/siteMetadata'
import { getPostSlug, getPublishedPosts } from '../lib/posts'

export const prerender = true

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts()

  return rss({
    title: siteMetadata.title,
    description: siteMetadata.description,
    site: siteMetadata.siteUrl,
    customData: `<language>${siteMetadata.language}</language>
      <managingEditor>${siteMetadata.email} (${siteMetadata.author})</managingEditor>
      <webMaster>${siteMetadata.email} (${siteMetadata.author})</webMaster>`,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary || '',
      link: `/blog/${getPostSlug(post)}`,
      categories: post.data.tags || [],
      author: siteMetadata.author,
    })),
  })
}
