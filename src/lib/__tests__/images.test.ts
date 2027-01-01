import { describe, expect, it } from 'vitest'
import { optimizeImageUrl } from '../images'

describe('optimizeImageUrl', () => {
  it('appends ImageKit transform parameters when absent', () => {
    expect(optimizeImageUrl('https://ik.imagekit.io/bqu15hkfo/post/cover.png', 800)).toBe(
      'https://ik.imagekit.io/bqu15hkfo/post/cover.png?tr=w-800,f-auto,q-80'
    )
  })

  it('does not double-append ImageKit transform parameters', () => {
    const url = 'https://ik.imagekit.io/bqu15hkfo/post/cover.png?tr=w-400'
    expect(optimizeImageUrl(url, 800)).toBe(url)
  })

  it('converts local static PNG/JPG paths to WebP', () => {
    expect(optimizeImageUrl('/static/images/logo.png', 112)).toBe('/static/images/logo.webp')
    expect(optimizeImageUrl('/static/images/blog/post.jpg', 600)).toBe('/static/images/blog/post.webp')
  })

  it('handles empty or undefined input safely', () => {
    expect(optimizeImageUrl(undefined)).toBe('')
    expect(optimizeImageUrl('')).toBe('')
  })
})
