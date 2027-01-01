import React, { useEffect, useState } from 'react'
import Giscus, { type Mapping } from '@giscus/react'

interface GiscusProps {
  repo: `${string}/${string}`
  repositoryId: string
  category: string
  categoryId: string
  mapping?: Mapping
  reactions?: string
  metadata?: string
  lightTheme?: string
  darkTheme?: string
  lang?: string
}

export default function Comments({
  repo,
  repositoryId,
  category,
  categoryId,
  mapping = 'pathname',
  reactions = '1',
  metadata = '0',
  lightTheme = 'light',
  darkTheme = 'transparent_dark',
  lang = 'en',
}: GiscusProps) {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
    const handleThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      setIsDark(detail === 'dark')
    }
    window.addEventListener('theme-change', handleThemeChange)
    return () => window.removeEventListener('theme-change', handleThemeChange)
  }, [])

  if (!repo || !repositoryId) return null

  return (
    <Giscus
      id={repositoryId}
      repo={repo}
      repoId={repositoryId}
      category={category}
      categoryId={categoryId}
      mapping={mapping}
      reactionsEnabled={reactions === '1' ? '1' : '0'}
      emitMetadata={metadata === '1' ? '1' : '0'}
      inputPosition="bottom"
      theme={isDark ? darkTheme : lightTheme}
      lang={lang}
      loading="eager"
    />
  )
}
