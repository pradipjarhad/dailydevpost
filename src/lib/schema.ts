import siteMetadata from '../lib/siteMetadata'
import headerNavLinks from '../../data/headerNavLinks'
import { formatCategoryTitle } from '../../utils/formatCategoryTitle'
import {
  getPostCategory,
  getPostSlug,
  getPostUrl,
  getReadingTime,
  slugify,
  type AuthorEntry,
  type PostEntry,
} from './posts'

function buildOrganization() {
  return {
    '@type': 'Organization',
    '@id': `${siteMetadata.siteUrl}/#organization`,
    name: siteMetadata.title,
    url: siteMetadata.siteUrl,
    logo: {
      '@type': 'ImageObject',
      '@id': `${siteMetadata.siteUrl}/#logo`,
      url: `${siteMetadata.siteUrl}${siteMetadata.siteLogo}`,
      width: 709,
      height: 692,
      caption: siteMetadata.title,
    },
    sameAs: [
      siteMetadata.github,
      siteMetadata.twitter,
      siteMetadata.linkedin,
      siteMetadata.instagram,
    ].filter(Boolean),
    contactPoint: {
      '@type': 'ContactPoint',
      email: siteMetadata.email,
      contactType: 'customer support',
    },
  }
}

function buildWebSite() {
  return {
    '@type': 'WebSite',
    '@id': `${siteMetadata.siteUrl}/#website`,
    url: siteMetadata.siteUrl,
    name: siteMetadata.title,
    publisher: { '@id': `${siteMetadata.siteUrl}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteMetadata.siteUrl}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

function buildNavigation() {
  return {
    '@type': 'ItemList',
    '@id': `${siteMetadata.siteUrl}/#navigation`,
    name: 'Main Navigation',
    itemListElement: headerNavLinks.map((link, index) => ({
      '@type': 'SiteNavigationElement',
      position: index + 1,
      name: link.title,
      url: link.href.includes('http') ? link.href : `${siteMetadata.siteUrl}${link.href}`,
    })),
  }
}

export function buildArticleGraph(post: PostEntry, authorDetails: AuthorEntry[]) {
  const slug = getPostSlug(post)
  const category = getPostCategory(post)
  const postUrl = getPostUrl(post)
  const rt = getReadingTime(post)
  const readTimeMinutes = Math.round(rt.minutes)
  const firstAuthor = authorDetails[0]

  const rawImage =
    post.data.thumbnail ||
    (Array.isArray(post.data.images) ? post.data.images[0] : post.data.images) ||
    siteMetadata.socialBanner

  const resolvedImageUrl = rawImage.includes('http')
    ? rawImage
    : `${siteMetadata.siteUrl}${rawImage}`

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteMetadata.siteUrl}/blog` },
    {
      '@type': 'ListItem',
      position: 3,
      name: formatCategoryTitle(category || ''),
      item: `${siteMetadata.siteUrl}/topics/${category}`,
    },
    { '@type': 'ListItem', position: 4, name: post.data.title, item: postUrl },
  ]

  const authorId =
    firstAuthor?.id === 'default' || !firstAuthor
      ? `${siteMetadata.siteUrl}/#person`
      : `${siteMetadata.siteUrl}/about/#${firstAuthor.id}`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      {
        '@type': 'Person',
        '@id': `${siteMetadata.siteUrl}/#person`,
        name: firstAuthor?.data.name || siteMetadata.personName,
        jobTitle: firstAuthor?.data.jobTitle || siteMetadata.personJobTitle,
        description: siteMetadata.personDescription,
        url: `${siteMetadata.siteUrl}/about`,
        image: `${siteMetadata.siteUrl}/static/images/pradip.png`,
        worksFor: { '@id': `${siteMetadata.siteUrl}/#organization` },
        knowsAbout: siteMetadata.personKnowsAbout,
        sameAs: [
          firstAuthor?.data.twitter,
          firstAuthor?.data.github,
          firstAuthor?.data.linkedin,
        ].filter(Boolean),
      },
      {
        '@type': 'BlogPosting',
        headline: post.data.title,
        datePublished: post.data.date.toISOString(),
        dateModified: (post.data.lastmod || post.data.date).toISOString(),
        description: post.data.summary,
        url: postUrl,
        articleSection: category,
        keywords: Array.isArray(post.data.tags) ? post.data.tags : undefined,
        inLanguage: 'en-US',
        timeRequired: `PT${readTimeMinutes}M`,
        isAccessibleForFree: true,
        '@id': `${postUrl}/#article`,
        isPartOf: { '@id': `${postUrl}/#webpage` },
        author: {
          '@id': authorId,
        },
        publisher: { '@id': `${siteMetadata.siteUrl}/#organization` },
        mainEntityOfPage: { '@id': `${postUrl}/#webpage` },
        image: {
          '@type': 'ImageObject',
          url: resolvedImageUrl,
          width: 1200,
          height: 630,
          caption: post.data.title,
        },
        wordCount: rt.words,
        hasPart: post.data.faqs ? { '@id': `${postUrl}/#faq` } : undefined,
      },
      {
        '@type': 'WebPage',
        '@id': `${postUrl}/#webpage`,
        url: postUrl,
        name: post.data.title,
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        breadcrumb: { '@id': `${postUrl}/#breadcrumb` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: resolvedImageUrl,
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.summary'],
        },
        description: post.data.summary,
        inLanguage: 'en-US',
      },
      buildNavigation(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${postUrl}/#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
      post.data.faqs && {
        '@type': 'FAQPage',
        '@id': `${postUrl}/#faq`,
        mainEntity: post.data.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ].filter(Boolean),
  }
}

export function buildBlogCollectionGraph() {
  const blogUrl = `${siteMetadata.siteUrl}/blog`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      {
        '@type': 'Person',
        '@id': `${siteMetadata.siteUrl}/#person`,
        name: siteMetadata.author,
        jobTitle: siteMetadata.personJobTitle,
        description: siteMetadata.personDescription,
        url: `${siteMetadata.siteUrl}/about`,
        image: `${siteMetadata.siteUrl}/static/images/pradip.png`,
        worksFor: { '@id': `${siteMetadata.siteUrl}/#organization` },
        knowsAbout: siteMetadata.personKnowsAbout,
        sameAs: [siteMetadata.twitter, siteMetadata.github, siteMetadata.linkedin].filter(Boolean),
      },
      {
        '@type': 'CollectionPage',
        '@id': `${blogUrl}/#webpage`,
        url: blogUrl,
        name: 'Blog',
        description: siteMetadata.description,
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        breadcrumb: { '@id': `${blogUrl}/#breadcrumb` },
        publisher: { '@id': `${siteMetadata.siteUrl}/#organization` },
        inLanguage: 'en-US',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'p'],
        },
      },
      buildNavigation(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${blogUrl}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: blogUrl },
        ],
      },
    ],
  }
}

export function buildTagCollectionGraph(tag: string, title: string) {
  const tagSlug = slugify(tag)
  const tagUrl = `${siteMetadata.siteUrl}/tags/${tagSlug}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      {
        '@type': 'Person',
        '@id': `${siteMetadata.siteUrl}/#person`,
        name: siteMetadata.author,
        jobTitle: siteMetadata.personJobTitle,
        description: siteMetadata.personDescription,
        url: `${siteMetadata.siteUrl}/about`,
        image: `${siteMetadata.siteUrl}/static/images/pradip.png`,
        worksFor: { '@id': `${siteMetadata.siteUrl}/#organization` },
        knowsAbout: siteMetadata.personKnowsAbout,
        sameAs: [siteMetadata.twitter, siteMetadata.github, siteMetadata.linkedin].filter(Boolean),
      },
      {
        '@type': 'CollectionPage',
        '@id': `${tagUrl}/#webpage`,
        url: tagUrl,
        name: title,
        description: `Articles tagged with ${title} on ${siteMetadata.title}`,
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        breadcrumb: { '@id': `${tagUrl}/#breadcrumb` },
        publisher: { '@id': `${siteMetadata.siteUrl}/#organization` },
        inLanguage: 'en-US',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'p'],
        },
      },
      buildNavigation(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${tagUrl}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Tags', item: `${siteMetadata.siteUrl}/tags` },
          { '@type': 'ListItem', position: 3, name: title, item: tagUrl },
        ],
      },
    ],
  }
}

function buildDefaultPerson() {
  return {
    '@type': 'Person',
    '@id': `${siteMetadata.siteUrl}/#person`,
    name: siteMetadata.author,
    jobTitle: siteMetadata.personJobTitle,
    description: siteMetadata.personDescription,
    url: `${siteMetadata.siteUrl}/about`,
    image: `${siteMetadata.siteUrl}/static/images/pradip.png`,
    worksFor: { '@id': `${siteMetadata.siteUrl}/#organization` },
    knowsAbout: siteMetadata.personKnowsAbout,
    sameAs: [siteMetadata.twitter, siteMetadata.github, siteMetadata.linkedin].filter(Boolean),
  }
}

export function buildHomeGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      buildDefaultPerson(),
      {
        '@type': 'WebPage',
        '@id': `${siteMetadata.siteUrl}/#webpage`,
        url: `${siteMetadata.siteUrl}/`,
        name: siteMetadata.title,
        description: siteMetadata.description,
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        about: { '@id': `${siteMetadata.siteUrl}/#organization` },
        inLanguage: 'en-US',
      },
      buildNavigation(),
    ],
  }
}

export function buildAboutGraph(author: AuthorEntry) {
  const aboutUrl = `${siteMetadata.siteUrl}/about`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      {
        '@type': 'Person',
        '@id': `${siteMetadata.siteUrl}/#person`,
        name: author.data.name || siteMetadata.author,
        jobTitle: author.data.jobTitle || author.data.occupation || siteMetadata.personJobTitle,
        description: author.data.description || siteMetadata.personDescription,
        url: aboutUrl,
        image: `${siteMetadata.siteUrl}${author.data.avatar || '/static/images/pradip.png'}`,
        worksFor: { '@id': `${siteMetadata.siteUrl}/#organization` },
        knowsAbout: siteMetadata.personKnowsAbout,
        sameAs: [author.data.twitter, author.data.github, author.data.linkedin].filter(Boolean),
      },
      {
        '@type': 'ProfilePage',
        '@id': `${aboutUrl}/#webpage`,
        url: aboutUrl,
        name: 'About DailyDevPost',
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        mainEntity: { '@id': `${siteMetadata.siteUrl}/#person` },
        breadcrumb: { '@id': `${aboutUrl}/#breadcrumb` },
        inLanguage: 'en-US',
      },
      buildNavigation(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${aboutUrl}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'About', item: aboutUrl },
        ],
      },
    ],
  }
}

export function buildTopicsIndexGraph() {
  const url = `${siteMetadata.siteUrl}/topics`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      {
        '@type': 'CollectionPage',
        '@id': `${url}/#webpage`,
        url,
        name: 'Topics',
        description:
          'Browse DailyDevPost topics for full-stack engineering, .NET backend systems, AI workflows, debugging, and performance optimization.',
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        breadcrumb: { '@id': `${url}/#breadcrumb` },
        inLanguage: 'en-US',
      },
      buildNavigation(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Topics', item: url },
        ],
      },
    ],
  }
}

export function buildTopicCollectionGraph(topic: string, title: string, description: string) {
  const topicUrl = `${siteMetadata.siteUrl}/topics/${topic}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      buildDefaultPerson(),
      {
        '@type': 'CollectionPage',
        '@id': `${topicUrl}/#webpage`,
        url: topicUrl,
        name: title,
        description,
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        breadcrumb: { '@id': `${topicUrl}/#breadcrumb` },
        publisher: { '@id': `${siteMetadata.siteUrl}/#organization` },
        inLanguage: 'en-US',
      },
      buildNavigation(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${topicUrl}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Topics', item: `${siteMetadata.siteUrl}/topics` },
          { '@type': 'ListItem', position: 3, name: title, item: topicUrl },
        ],
      },
    ],
  }
}

export function buildTagsIndexGraph() {
  const url = `${siteMetadata.siteUrl}/tags`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      {
        '@type': 'CollectionPage',
        '@id': `${url}/#webpage`,
        url,
        name: 'Tags',
        description:
          'Explore topics and technologies covered on DailyDevPost including React, Next.js, .NET, and performance optimization.',
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        breadcrumb: { '@id': `${url}/#breadcrumb` },
        inLanguage: 'en-US',
      },
      buildNavigation(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Tags', item: url },
        ],
      },
    ],
  }
}

export function buildEbookGraph() {
  const url = `${siteMetadata.siteUrl}/ebook`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      buildDefaultPerson(),
      {
        '@type': 'Product',
        '@id': `${url}/#product`,
        name: 'The Future-Proof Frontend Developer',
        description:
          'A comprehensive digital guide to building engineering mindset, structured problem-solving, architecture judgment, and AI-assisted workflows.',
        image: `${siteMetadata.siteUrl}/static/images/ebook/the-future-proof-frontend-dev/front-page-cover.png`,
        brand: { '@id': `${siteMetadata.siteUrl}/#organization` },
        offers: [
          {
            '@type': 'Offer',
            price: '9.99',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url,
          },
          {
            '@type': 'Offer',
            price: '299',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url,
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${url}/#webpage`,
        url,
        name: 'The Future-Proof Frontend Developer | eBook',
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        breadcrumb: { '@id': `${url}/#breadcrumb` },
        inLanguage: 'en-US',
      },
      buildNavigation(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'eBook', item: url },
        ],
      },
    ],
  }
}


export function buildWebPageGraph(opts: {
  path: string
  name: string
  description: string
  pageType?: 'WebPage' | 'ContactPage' | 'CollectionPage'
}) {
  const cleanPath = opts.path.startsWith('/') ? opts.path : `/${opts.path}`
  const url = `${siteMetadata.siteUrl}${cleanPath}`
  const pageType = opts.pageType || 'WebPage'

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      {
        '@type': pageType,
        '@id': `${url}/#webpage`,
        url,
        name: opts.name,
        description: opts.description,
        isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
        breadcrumb: { '@id': `${url}/#breadcrumb` },
        publisher: { '@id': `${siteMetadata.siteUrl}/#organization` },
        inLanguage: 'en-US',
      },
      buildNavigation(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
          { '@type': 'ListItem', position: 2, name: opts.name, item: url },
        ],
      },
    ],
  }
}