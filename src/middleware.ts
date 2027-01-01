import { defineMiddleware } from 'astro:middleware'

const LEGACY_CATEGORIES = new Set([
  'ai-for-developers',
  'backend-engineering',
  'build-in-public',
  'career-and-growth',
  'debugging-and-fixes',
  'dev-diary',
  'frontend-engineering',
  'javascript-deep-dives',
  'performance-optimization',
  'tooling-and-dx',
])

const EXACT_REDIRECTS: Record<string, string> = {
  '/book': '/ebook',
  '/refund-policy': '/ebook',
  '/categories': '/topics',
  '/blog/how-i-learned-to-read-error-messages-better': '/blog/how-to-read-react-stack-trace',
  '/blog/one-mistake-i-made-with-useEffect-and-how-i-think-about-it-now':
    '/blog/one-mistake-i-made-with-useeffect-and-how-i-think-about-it-now',
  '/blog/build-in-public/one-mistake-i-made-with-useEffect-and-how-i-think-about-it-now':
    '/blog/one-mistake-i-made-with-useeffect-and-how-i-think-about-it-now',
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

  // 1. Exact redirects
  if (EXACT_REDIRECTS[normalized]) {
    return context.redirect(EXACT_REDIRECTS[normalized], 301)
  }

  // 2. Legacy /blog/category/:category(/page/:page)? -> /topics/:category(/page/:page)?
  const blogCatMatch = normalized.match(/^\/blog\/category\/([^/]+)(?:\/page\/(\d+))?$/)
  if (blogCatMatch && LEGACY_CATEGORIES.has(blogCatMatch[1])) {
    const dest = blogCatMatch[2]
      ? `/topics/${blogCatMatch[1]}/page/${blogCatMatch[2]}`
      : `/topics/${blogCatMatch[1]}`
    return context.redirect(dest, 301)
  }

  // 3. Legacy /blog/:category/:slug -> /blog/:slug
  const blogCatSlugMatch = normalized.match(/^\/blog\/([^/]+)\/([^/]+)$/)
  if (blogCatSlugMatch && LEGACY_CATEGORIES.has(blogCatSlugMatch[1]) && blogCatSlugMatch[1] !== 'page') {
    return context.redirect(`/blog/${blogCatSlugMatch[2].toLowerCase()}`, 301)
  }

  // 4. Legacy /blog/:category -> /topics/:category
  const blogCatOnlyMatch = normalized.match(/^\/blog\/([^/]+)$/)
  if (blogCatOnlyMatch && LEGACY_CATEGORIES.has(blogCatOnlyMatch[1])) {
    return context.redirect(`/topics/${blogCatOnlyMatch[1]}`, 301)
  }

  return next()
})
