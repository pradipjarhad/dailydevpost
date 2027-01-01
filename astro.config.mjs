import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import tailwind from '@astrojs/tailwind'
import cloudflare from '@astrojs/cloudflare'
import path from 'path'

import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeKatex from 'rehype-katex'
import rehypeCitation from 'rehype-citation'
import rehypePrismPlus from 'rehype-prism-plus'
import { visit } from 'unist-util-visit'
import { h } from 'hastscript'

const rehypeLinkifyBibUrls = () => {
  return (tree) => {
    visit(tree, 'element', (node) => {
      const className = node.properties?.className
      const isCslEntry =
        (typeof className === 'string' && className.includes('csl-entry')) ||
        (Array.isArray(className) &&
          className.some((cn) => typeof cn === 'string' && cn.includes('csl-entry')))

      if (node.tagName === 'div' && isCslEntry) {
        const urlRegex = /(https?:\/\/[^\s{}]+)/g
        const newChildren = []

        node.children.forEach((child) => {
          if (child.type === 'text') {
            let lastIndex = 0
            let match
            urlRegex.lastIndex = 0

            while ((match = urlRegex.exec(child.value)) !== null) {
              if (match.index > lastIndex) {
                newChildren.push({ type: 'text', value: child.value.slice(lastIndex, match.index) })
              }
              const url = match[0]
              newChildren.push(
                h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, url)
              )
              lastIndex = match.index + url.length
            }

            if (lastIndex < child.value.length) {
              newChildren.push({ type: 'text', value: child.value.slice(lastIndex) })
            }
          } else {
            newChildren.push(child)
          }
        })

        node.children = newChildren
      }
    })
  }
}

export default defineConfig({
  site: 'https://dailydevpost.com',
  output: 'static',
  adapter: cloudflare({
    imageService: 'compile',
  }),
  integrations: [react(), mdx(), tailwind({ applyBaseStyles: false })],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  vite: {
    envPrefix: ['PUBLIC_', 'NEXT_PUBLIC_'],
  },
  image: {
    domains: ['picsum.photos', 'ik.imagekit.io'],
  },
  markdown: {
    syntaxHighlight: false,
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [
      rehypeSlug,
      rehypeAutolinkHeadings,
      rehypeKatex,
      [rehypeCitation, { path: path.join(process.cwd(), 'data', 'blog'), linkCitations: true }],
      rehypeLinkifyBibUrls,
      [rehypePrismPlus, { defaultLanguage: 'js', ignoreMissing: true }],
    ],
  },
})
