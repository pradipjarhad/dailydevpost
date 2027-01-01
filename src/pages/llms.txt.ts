import type { APIRoute } from 'astro'
import siteMetadata from '../lib/siteMetadata'
import { editorialPillars } from '../../data/topicMeta'
import { getPostUrl, getPublishedPosts } from '../lib/posts'

export const prerender = true

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts()

  const lines: string[] = [
    `# ${siteMetadata.title}`,
    '',
    `> ${siteMetadata.description}`,
    '',
    `Author: ${siteMetadata.author} (${siteMetadata.personJobTitle})`,
    `Site: ${siteMetadata.siteUrl}`,
    `Sitemap: ${siteMetadata.siteUrl}/sitemap.xml`,
    `RSS: ${siteMetadata.siteUrl}/feed.xml`,
    '',
    '## Editorial Pillars',
    '',
    ...editorialPillars.map(
      (p) => `- [${p.title}](${siteMetadata.siteUrl}${p.href}): ${p.summary}`
    ),
    '',
    '## Core Pages',
    '',
    `- [All Articles](${siteMetadata.siteUrl}/blog): Full archive of engineering guides and teardowns`,
    `- [Topics](${siteMetadata.siteUrl}/topics): Curated topic hubs`,
    `- [About](${siteMetadata.siteUrl}/about): Author background, expertise, and engineering philosophy`,
    `- [The Future-Proof Frontend Developer eBook](${siteMetadata.siteUrl}/ebook): Digital engineering playbook`,
    `- [Newsletter](${siteMetadata.siteUrl}/newsletter): Weekly builder dispatch`,
    '',
    '## Articles',
    '',
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${getPostUrl(post)})${post.data.summary ? `: ${post.data.summary}` : ''}`
    ),
    '',
  ]

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
