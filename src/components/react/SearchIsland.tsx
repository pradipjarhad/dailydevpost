import React, { useEffect, useState } from 'react'
import { navigate } from 'astro:transitions/client'
import {
  KBarAnimator,
  KBarPortal,
  KBarPositioner,
  KBarProvider,
  KBarResults,
  KBarSearch,
  useKBar,
  useMatches,
  useRegisterActions,
  type Action,
} from 'kbar'

interface SearchDoc {
  slug: string
  path: string
  title: string
  summary?: string
  date: string
  tags?: string[]
  category?: string
}

function RenderResults() {
  const { results } = useMatches()

  return (
    <KBarResults
      items={results}
      onRender={({ item, active }) =>
        typeof item === 'string' ? (
          <div className="block border-t border-gray-100 px-4 pb-2 pt-6 text-xs font-semibold uppercase text-primary-600 dark:border-gray-800">
            {item}
          </div>
        ) : (
          <div
            className={`flex cursor-pointer justify-between px-4 py-2 ${
              active
                ? 'bg-primary-600 text-gray-100'
                : 'bg-transparent text-gray-700 dark:text-gray-100'
            }`}
          >
            <div className="flex space-x-2">
              <div className="block">
                {item.subtitle && (
                  <div
                    className={`${
                      active ? 'text-gray-200' : 'text-gray-400'
                    } text-xs`}
                  >
                    {item.subtitle}
                  </div>
                )}
                <div>{item.name}</div>
              </div>
            </div>
          </div>
        )
      }
    />
  )
}

function SearchBridge() {
  const { query } = useKBar()
  const [actions, setActions] = useState<Action[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const loadDocs = async () => {
      if (loaded) return
      try {
        const res = await fetch('/search.json')
        if (!res.ok) return
        const docs: SearchDoc[] = await res.json()
        const mapped: Action[] = docs.map((doc) => ({
          id: doc.path,
          name: doc.title,
          keywords: [doc.summary || '', ...(doc.tags || []), doc.category || ''].join(' '),
          section: 'Content',
          subtitle: new Date(doc.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          }),
          perform: () => {
            navigate(`/${doc.path}`)
          },
        }))
        setActions(mapped)
        setLoaded(true)
      } catch (err) {
        console.error('Failed to load search index:', err)
      }
    }

    const handleOpen = () => {
      loadDocs()
      query.toggle()
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        loadDocs()
      }
    }

    window.addEventListener('open-kbar', handleOpen)
    window.addEventListener('keydown', handleKeyDown)

    // Auto-open on ?q= query param (WebSite SearchAction schema)
    const params = new URLSearchParams(window.location.search)
    const q = params.get('q')
    if (q) {
      loadDocs().then(() => {
        query.setSearch(q)
        query.toggle()
      })
    }

    return () => {
      window.removeEventListener('open-kbar', handleOpen)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [query, loaded])

  useRegisterActions(actions, [actions])

  return null
}

export default function SearchIsland() {
  return (
    <KBarProvider>
      <SearchBridge />
      <KBarPortal>
        <KBarPositioner className="z-50 bg-gray-300/50 p-4 backdrop-blur backdrop-filter dark:bg-black/50">
          <KBarAnimator className="w-full max-w-xl">
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center space-x-4 p-4">
                <span className="block w-5">
                  <svg
                    className="text-gray-400 dark:text-gray-300"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </span>
                <KBarSearch
                  defaultPlaceholder="Type a command or search..."
                  className="h-8 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none dark:text-gray-200 dark:placeholder-gray-500"
                />
                <kbd className="inline-block whitespace-nowrap rounded border border-gray-400 px-1.5 align-middle text-xs font-medium leading-4 tracking-wide text-gray-400">
                  ESC
                </kbd>
              </div>
              <RenderResults />
            </div>
          </KBarAnimator>
        </KBarPositioner>
      </KBarPortal>
    </KBarProvider>
  )
}
