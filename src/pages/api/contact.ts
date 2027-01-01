import type { APIRoute } from 'astro'
import siteMetadata from '../../lib/siteMetadata'

export const prerender = false

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const contentType = request.headers.get('content-type') || ''
    let name = ''
    let email = ''
    let message = ''

    if (contentType.includes('application/x-www-form-urlencoded')) {
      const formData = await request.formData()
      name = (formData.get('name') as string) || ''
      email = (formData.get('email') as string) || ''
      message = (formData.get('message') as string) || ''
    } else {
      const body = (await request.json()) as { name?: string; email?: string; message?: string }
      name = body.name || ''
      email = body.email || ''
      message = body.message || ''
    }

    if (!email || !message) {
      return new Response(JSON.stringify({ error: 'Email and message are required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const runtimeEnv = (locals as { runtime?: { env?: Record<string, string> } })?.runtime?.env
    const resendApiKey =
      runtimeEnv?.RESEND_API_KEY ||
      runtimeEnv?.NEXT_PUBLIC_RESEND_API_KEY ||
      import.meta.env.RESEND_API_KEY ||
      process.env.RESEND_API_KEY ||
      process.env.NEXT_PUBLIC_RESEND_API_KEY

    if (!resendApiKey) {
      return new Response(JSON.stringify({ error: 'Mail delivery service not configured.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const fromEmail =
      runtimeEnv?.RESEND_FROM_EMAIL ||
      import.meta.env.RESEND_FROM_EMAIL ||
      process.env.RESEND_FROM_EMAIL ||
      'Contact Form <onboarding@resend.dev>'

    const toEmail =
      runtimeEnv?.RESEND_TO_EMAIL ||
      import.meta.env.RESEND_TO_EMAIL ||
      process.env.RESEND_TO_EMAIL ||
      siteMetadata.email ||
      'pradip@dailydevpost.com'

    const emailHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #4f46e5; border-bottom: 2px solid #eee; padding-bottom: 10px;">📬 New Contact Form Message</h2>
        <p style="font-size: 16px; margin: 10px 0;"><strong>Name:</strong> ${name || 'Anonymous'}</p>
        <p style="font-size: 16px; margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #4f46e5;">${email}</a></p>
        <div style="margin-top: 20px; padding: 15px; background-color: #f9fafb; border-radius: 8px; border-left: 4px solid #4f46e5;">
          <p style="font-size: 15px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
        </div>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;" />
        <p style="font-size: 12px; color: #9ca3af; text-align: center;">DailyDevPost Form Guard running on Cloudflare Edge</p>
      </div>
    `

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: toEmail,
        subject: `📬 DailyDevPost: Message from ${name || 'Anonymous'}`,
        html: emailHtml,
        reply_to: email,
      }),
    })

    const resendData = (await resendResponse.json()) as {
      id?: string
      message?: string
      error?: { message: string }
    }

    if (!resendResponse.ok) {
      return new Response(
        JSON.stringify({
          error:
            resendData.message ||
            resendData.error?.message ||
            'Failed to deliver message via email provider.',
        }),
        { status: resendResponse.status, headers: { 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Message sent successfully!', id: resendData.id }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    console.error('Contact route handler caught error:', error)
    return new Response(JSON.stringify({ error: 'Internal server error.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
