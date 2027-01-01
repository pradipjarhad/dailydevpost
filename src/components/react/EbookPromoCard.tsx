import React, { useState, useEffect } from 'react'

export default function EbookPromoCard() {
  const [isIndia, setIsIndia] = useState<boolean | null>(null)
  const [geoLoading, setGeoLoading] = useState(true)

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

  return (
    <div className="relative group flex w-full flex-col justify-between space-y-6 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-white to-slate-50 p-6 shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_30px_60px_-15px_rgba(14,165,233,0.25)] dark:border-slate-800 dark:from-slate-900/90 dark:to-slate-950/90 dark:hover:shadow-[0_30px_60px_-15px_rgba(14,165,233,0.2)] sm:p-7">
      <div className="pointer-events-none absolute right-0 top-0 -mr-16 -mt-16 h-48 w-48 rounded-full bg-gradient-to-tr from-sky-400/20 to-indigo-500/25 blur-3xl transition-transform duration-700 group-hover:scale-125"></div>
      <div className="pointer-events-none absolute bottom-0 left-0 -ml-16 -mb-16 h-44 w-44 rounded-full bg-gradient-to-tr from-indigo-500/10 to-purple-500/15 blur-3xl transition-transform duration-700 group-hover:scale-125"></div>

      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative w-32 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200/50 shadow-[0_15px_30px_rgba(0,0,0,0.15)] transition-all duration-500 group-hover:-rotate-1 group-hover:scale-[1.04] group-hover:shadow-[0_20px_40px_rgba(14,165,233,0.3)] dark:border-black/30 sm:w-36">
          <img
            src="/static/images/ebook/the-future-proof-frontend-dev/front-page-cover.png"
            alt="The Future-Proof Frontend Developer eBook Cover"
            width={200}
            height={267}
            className="h-auto w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
        </div>

        <div className="flex-1 space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center space-x-1.5 rounded-full border border-sky-200/30 bg-sky-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:border-sky-500/10 dark:bg-sky-950/60 dark:text-sky-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-500"></span>
            <span>Featured Guide</span>
          </div>

          <h3 className="text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-primary-500 dark:text-white sm:text-xl">
            The Future-Proof Frontend Developer
          </h3>

          <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            Build the skills AI can't replace: engineering principles, structured problem-solving,
            and career positioning.
          </p>

          <div className="flex items-center justify-center space-x-1 pt-1 sm:justify-start">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg
                key={s}
                className="h-3.5 w-3.5 fill-current text-amber-400 drop-shadow-sm filter"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500">
              5.0 (120+ reviews)
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-800/80 sm:flex-row">
        <div className="text-center sm:text-left">
          <span className="block text-[9px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Format: PDF
          </span>
          <div className="flex h-6 items-center justify-center sm:justify-start">
            {geoLoading ? (
              <div className="flex items-center space-x-1.5">
                <div
                  className="h-2.5 w-2.5 animate-bounce rounded-full bg-slate-300 dark:bg-slate-700"
                  style={{ animationDelay: '0ms' }}
                ></div>
                <div
                  className="h-2.5 w-2.5 animate-bounce rounded-full bg-slate-300 dark:bg-slate-700"
                  style={{ animationDelay: '150ms' }}
                ></div>
                <div
                  className="h-2.5 w-2.5 animate-bounce rounded-full bg-slate-300 dark:bg-slate-700"
                  style={{ animationDelay: '300ms' }}
                ></div>
              </div>
            ) : (
              <span className="flex items-baseline text-lg font-black text-slate-800 dark:text-slate-100">
                {isIndia ? '₹299' : '$9.99'}
                <span className="ml-1.5 text-xs font-semibold text-slate-400 line-through">
                  {isIndia ? '₹599' : '$19.99'}
                </span>
              </span>
            )}
          </div>
        </div>

        <a
          href="/ebook"
          className="inline-flex w-full transform items-center justify-center rounded-2xl border border-primary-500/20 bg-gradient-to-r from-primary-600 to-indigo-600 px-6 py-3 text-xs font-extrabold text-white shadow-lg transition-all duration-300 hover:from-primary-500 hover:to-indigo-500 hover:shadow-primary-500/20 active:scale-[0.98] dark:hover:shadow-primary-500/10 sm:w-auto sm:text-sm"
        >
          Get Instant Access &rarr;
        </a>
      </div>
    </div>
  )
}
