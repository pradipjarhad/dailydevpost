import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
})

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    slug: z.string().optional(),
    lastmod: z.coerce.date().optional(),
    draft: z.boolean().optional(),
    summary: z.string().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    images: z.union([z.string(), z.array(z.string())]).optional(),
    thumbnail: z.string().optional(),
    thumbnailAlt: z.string().optional(),
    authors: z.array(z.string()).optional(),
    layout: z.string().optional(),
    bibliography: z.string().optional(),
    canonicalUrl: z.string().optional(),
    faqs: z.array(faqSchema).optional(),
  }),
})

const authors = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './content/authors' }),
  schema: z.object({
    name: z.string(),
    avatar: z.string().optional(),
    occupation: z.string().optional(),
    company: z.string().optional(),
    email: z.string().optional(),
    twitter: z.string().optional(),
    linkedin: z.string().optional(),
    github: z.string().optional(),
    layout: z.string().optional(),
    description: z.string().optional(),
    motto: z.string().optional(),
    jobTitle: z.string().optional(),
    worksFor: z.string().optional(),
  }),
})

export const collections = { posts, authors }
