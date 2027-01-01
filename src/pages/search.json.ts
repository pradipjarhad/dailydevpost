import type { APIRoute } from 'astro'
import { getPublishedPosts, toCorePost } from '../lib/posts'

export const prerender = true

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts()
  const searchDocs = posts.map(toCorePost)

  return new Response(JSON.stringify(searchDocs), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  })
}
