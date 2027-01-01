import React, { useRef, useState } from 'react'

export interface NewsletterProps {
  title?: string
}

export default function NewsletterSignup({
  title = 'Subscribe to the newsletter',
}: NewsletterProps) {
  const inputEl = useRef<HTMLInputElement>(null)
  const [error, setError] = useState(false)
  const [message, setMessage] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)

  const subscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!inputEl.current?.value) return

    setLoading(true)
    setError(false)
    setMessage('')

    try {
      const res = await fetch('/api/newsletter', {
        body: JSON.stringify({
          email: inputEl.current.value,
        }),
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'POST',
      })

      const data = await res.json()
      if (!res.ok || data.error) {
        setError(true)
        setMessage(data.error || 'Your e-mail address is invalid or you are already subscribed!')
        return
      }

      inputEl.current.value = ''
      setError(false)
      setSubscribed(true)
    } catch {
      setError(true)
      setMessage('Something went wrong. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="pb-1 text-lg font-semibold text-gray-800 dark:text-gray-100">{title}</div>
      <form className="flex flex-col sm:flex-row" onSubmit={subscribe}>
        <div>
          <label htmlFor="email-input">
            <span className="sr-only">Email address</span>
            <input
              autoComplete="email"
              className="w-72 rounded-md px-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600 dark:bg-black"
              id="email-input"
              name="email"
              placeholder={subscribed ? "You're subscribed ! 🎉" : 'Enter your email'}
              ref={inputEl}
              required
              type="email"
              disabled={subscribed || loading}
            />
          </label>
        </div>
        <div className="mt-2 flex w-full rounded-md shadow-sm sm:ml-3 sm:mt-0">
          <button
            className={`w-full rounded-md bg-primary-500 px-4 py-2 font-medium text-white sm:py-0 ${
              subscribed || loading
                ? 'cursor-default opacity-80'
                : 'hover:bg-primary-700 dark:hover:bg-primary-400'
            } focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 dark:ring-offset-black`}
            type="submit"
            disabled={subscribed || loading}
          >
            {subscribed ? 'Thank you!' : loading ? 'Subscribing...' : 'Sign up'}
          </button>
        </div>
      </form>
      {error && (
        <div className="w-72 pt-2 text-sm text-red-500 dark:text-red-400 sm:w-96">{message}</div>
      )}
    </div>
  )
}
