import React from 'react'
import { createRoot } from 'react-dom/client'
import SearchIsland from '../components/react/SearchIsland'

let initialized = false

export function mountSearch(container: HTMLElement) {
  if (initialized) return
  initialized = true
  const root = createRoot(container)
  root.render(<SearchIsland />)
}
