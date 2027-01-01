export function optimizeImageUrl(src: string | undefined, width = 800): string {
  if (!src) return ''

  if (src.includes('ik.imagekit.io') && !src.includes('tr=')) {
    const sep = src.includes('?') ? '&' : '?'
    return `${src}${sep}tr=w-${width},f-auto,q-80`
  }

  if (src.startsWith('/static/images/') && /\.(png|jpe?g)$/i.test(src)) {
    return src.replace(/\.(png|jpe?g)$/i, '.webp')
  }

  return src
}
