import rss from '@astrojs/rss'
import type { APIRoute, GetStaticPaths } from 'astro'
import siteMetadata from '../../../lib/siteMetadata'
import { getPostSlug, getPublishedPosts, getTagCounts, slugify } from '../../../lib/posts'

export const prerender = true

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPublishedPosts()
  const tagCounts = getTagCounts(posts)

  return Object.keys(tagCounts)
    .filter((tag) => tagCounts[tag] >= 3)
    .map((tag) => ({
      params: { tag },
    }))
}

export const GET: APIRoute = async ({ params }) => {
  const tag = params.tag!
  const posts = await getPublishedPosts()
  const filteredPosts = posts.filter((post) =>
    (post.data.tags || []).some((t) => slugify(t) === tag)
  )

  return rss({
    title: siteMetadata.title,
    description: siteMetadata.description,
    site: siteMetadata.siteUrl,
    customData: `<language>${siteMetadata.language}</language>`,
    items: filteredPosts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary || '',
      link: `/blog/${getPostSlug(post)}`,
      categories: post.data.tags || [],
      author: siteMetadata.author,
    })),
  })
}
