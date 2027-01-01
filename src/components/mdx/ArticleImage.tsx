import React from 'react'
import { optimizeImageUrl } from '../../lib/images'

interface ArticleImageProps {
  src: string
  alt?: string
  className?: string
  priority?: boolean
}

export default function ArticleImage({
  src,
  alt,
  className = 'article-image',
  priority = false,
}: ArticleImageProps) {
  let resolvedAlt = alt
  if (!resolvedAlt) {
    const parts = src.split('/')
    const filename = parts[parts.length - 1]
    resolvedAlt = filename.split('.')[0].replace(/-/g, ' ')

  }

  return (
    <figure className="article-fig not-prose my-8">
      <div className="relative aspect-video w-full overflow-hidden rounded-lg">
        <img
          src={optimizeImageUrl(src, 1200)}
          alt={resolvedAlt}
          width={1200}
          height={675}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`${className} h-full w-full object-cover`}
        />
      </div>
      <figcaption className="mt-2 text-center text-sm italic text-gray-600 dark:text-gray-400">
        Image: {resolvedAlt}
      </figcaption>
    </figure>
  )
}
