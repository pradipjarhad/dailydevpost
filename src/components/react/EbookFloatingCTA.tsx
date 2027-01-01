import React, { useState, useEffect, useRef } from 'react'

export default function EbookFloatingCTA() {
  const [hasReachedThreshold, setHasReachedThreshold] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const [isIndia, setIsIndia] = useState<boolean | null>(null)
  const [geoLoading, setGeoLoading] = useState(true)
  const [hasVisitedLanding, setHasVisitedLanding] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    try {
      const visited = localStorage.getItem('has_visited_ebook_landing')
      if (visited === 'true') {
        setHasVisitedLanding(true)
      }
    } catch (e) {
      console.error('Failed to read localStorage', e)
    }
  }, [])

  useEffect(() => {
    setGeoLoading(true)
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
      if (
        tz &&
        (tz.includes('Kolkata') ||
          tz.includes('Calcutta') ||
          tz.includes('Bombay') ||
          tz.includes('Madras'))
      ) {
        setIsIndia(true)
        setGeoLoading(false)
        return
      }
    } catch (e) {
      console.error('Timezone check failed', e)
    }

    fetch('https://ipapi.co/json/')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then((data) => {
        setIsIndia(data.country_code === 'IN')
      })
      .catch((err) => {
        console.error('Geolocation check failed, falling back to global pricing', err)
        setIsIndia(false)
      })
      .finally(() => {
        setGeoLoading(false)
      })
  }, [])

  useEffect(() => {
    if (isDismissed) return

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const winHeight = window.innerHeight
      const scrollable = docHeight - winHeight

      if (scrollable > 0 && scrollTop / scrollable >= 0.3) {
        setHasReachedThreshold(true)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isDismissed])

  useEffect(() => {
    if (hasReachedThreshold && !isDismissed) {
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [hasReachedThreshold, isDismissed])

  useEffect(() => {
    if (!isVisible) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isVisible])

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('ebook-cta-visible', { detail: isVisible }))
    return () => {
      window.dispatchEvent(new CustomEvent('ebook-cta-visible', { detail: false }))
    }
  }, [isVisible])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => {
      setIsDismissed(true)
    }, 350)
  }

  if (isDismissed || (!hasReachedThreshold && !isVisible)) return null

  const getButtonProps = () => {
    if (hasVisitedLanding) {
      const href = isIndia
        ? 'https://dailydevpost.myinstamojo.com/product/the-future-proof-frontend-developer'
        : 'https://dailydevpost.gumroad.com/l/the-future-proof-frontend-developer?wanted=true'
      const text = geoLoading ? 'Buy Now' : 'Get the Ebook'
      return { href, target: '_blank', rel: 'noopener noreferrer', text }
    } else {
      return { href: '/ebook', target: '_self', rel: undefined, text: 'Explore eBook \u2192' }
    }
  }

  const buttonProps = getButtonProps()

  return (
    <div
      role="complementary"
      aria-label="eBook Recommendation"
      className={`fixed bottom-4 left-4 right-4 z-40 rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-2xl backdrop-blur-md transition-all duration-[350ms] ease-out motion-safe:transition-all motion-safe:duration-[350ms] motion-reduce:transition-none dark:border-slate-800/90 dark:bg-slate-950/95 md:bottom-8 md:left-8 md:right-auto md:w-[360px] ${
        isVisible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-8 opacity-0'
      }`}
    >
      <div className="pointer-events-none absolute right-0 top-0 -mr-12 -mt-12 h-28 w-28 rounded-full bg-gradient-to-tr from-sky-400/10 to-indigo-500/15 blur-2xl"></div>
      <div className="pointer-events-none absolute bottom-0 left-0 -ml-12 -mb-12 h-24 w-24 rounded-full bg-gradient-to-tr from-indigo-500/5 to-purple-500/10 blur-2xl"></div>

      <button
        ref={closeButtonRef}
        onClick={handleClose}
        aria-label="Dismiss eBook Recommendation"
        className="absolute right-2.5 top-2.5 z-10 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:hover:bg-slate-900 dark:hover:text-slate-200"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="relative flex items-center space-x-3.5">
        <div className="relative h-[80px] w-[60px] flex-shrink-0 overflow-hidden rounded-md border border-slate-200/30 shadow-md transition-all duration-500 dark:border-black/20 md:h-[90px] md:w-[68px]">
          <img
            src="/static/images/ebook/the-future-proof-frontend-dev/front-page-cover.png"
            alt="The Future-Proof Frontend Developer eBook Cover"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent"></div>
        </div>

        <div className="min-w-0 flex-1 pr-6">
          <div className="space-y-0.5">
            <h3 className="truncate text-xs font-extrabold leading-tight text-slate-950 dark:text-white md:text-sm">
              The Future-Proof Frontend Developer
            </h3>
            <p className="truncate text-[10px] font-bold leading-none text-slate-500 dark:text-slate-400 md:text-xs">
              Build the Skills AI Can't Replace
            </p>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="mb-0.5 text-[8px] font-extrabold uppercase tracking-widest leading-none text-slate-400 dark:text-slate-500">
                PDF Ebook
              </span>
              <div className="flex h-4 items-baseline">
                {geoLoading ? (
                  <span className="animate-pulse text-[9px] text-slate-400">Loading...</span>
                ) : (
                  <span className="text-xs font-black text-slate-800 dark:text-slate-200">
                    {isIndia ? '₹299' : '$9.99'}
                    <span className="ml-1 text-[9px] font-normal text-slate-400 line-through">
                      {isIndia ? '₹599' : '$19.99'}
                    </span>
                  </span>
                )}
              </div>
            </div>

            <a
              href={buttonProps.href}
              target={buttonProps.target}
              rel={buttonProps.rel}
              className="inline-flex transform items-center justify-center rounded-lg bg-gradient-to-r from-primary-600 to-indigo-600 px-3 py-1.5 text-[10px] font-extrabold text-white shadow-sm transition-all duration-300 hover:from-primary-500 hover:to-indigo-500 hover:shadow-primary-500/10 focus:outline-none focus:ring-2 focus:ring-primary-500 active:scale-[0.97] md:text-xs"
            >
              {buttonProps.text}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
