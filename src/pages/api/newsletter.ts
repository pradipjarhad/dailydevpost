import type { APIRoute } from 'astro'

export const prerender = false

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = (await request.json()) as { email?: string }
    const email = body.email?.trim()

    if (!email) {
      return new Response(JSON.stringify({ error: 'Email is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const runtimeEnv = (locals as { runtime?: { env?: Record<string, string> } })?.runtime?.env
    const apiKey =
      runtimeEnv?.EMAILOCTOPUS_API_KEY ||
      import.meta.env.EMAILOCTOPUS_API_KEY ||
      process.env.EMAILOCTOPUS_API_KEY
    const listId =
      runtimeEnv?.EMAILOCTOPUS_LIST_ID ||
      import.meta.env.EMAILOCTOPUS_LIST_ID ||
      process.env.EMAILOCTOPUS_LIST_ID

    if (!apiKey || !listId) {
      return new Response(JSON.stringify({ error: 'Newsletter service not configured' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const res = await fetch(`https://emailoctopus.com/api/1.6/lists/${listId}/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: apiKey,
        email_address: email,
      }),
    })

    const data = (await res.json()) as { error?: { message?: string } }

    if (!res.ok) {
      return new Response(
        JSON.stringify({
          error: data.error?.message || 'There was an error subscribing to the list.',
        }),
        { status: res.status, headers: { 'Content-Type': 'application/json' } }
      )
    }

    return new Response(JSON.stringify({ message: 'Subscribed successfully' }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Newsletter route error:', error)
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
