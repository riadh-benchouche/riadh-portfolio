import sgMail from '@sendgrid/mail'
import { NextResponse } from 'next/server'
import fs from 'node:fs'
import path from 'node:path'

const apiKey = process.env.SENDGRID_API_KEY
if (apiKey) sgMail.setApiKey(apiKey)

/** Values come from a public form, so they are escaped before entering HTML. */
function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function readConfirmationTemplate(firstName: string, lastName: string) {
  try {
    const templatePath = path.join(
      process.cwd(),
      'src',
      'templates',
      'email-confirmation.html',
    )
    return fs
      .readFileSync(templatePath, 'utf8')
      .replace(/{{firstName}}/g, escapeHtml(firstName))
      .replace(/{{lastName}}/g, escapeHtml(lastName))
  } catch {
    // A missing template must never cost us the lead: the notification
    // below still goes out, and the sender still gets an acknowledgement.
    return null
  }
}

export async function POST(req: Request): Promise<Response> {
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: 'mail_not_configured' },
      { status: 500 },
    )
  }

  let data: Record<string, unknown>
  try {
    data = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 })
  }

  const { firstName, lastName, company, email, phoneNumber, message } = data as {
    firstName?: string
    lastName?: string
    company?: string
    email?: string
    phoneNumber?: string
    message?: string
  }

  if (!firstName || !lastName || !email || !message) {
    return NextResponse.json({ ok: false, error: 'missing_fields' }, { status: 400 })
  }

  const notification = `
    <h1>New contact form submission</h1>
    <p><strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(company) || 'N/A'}</p>
    <p><strong>Phone Number:</strong> ${escapeHtml(phoneNumber) || 'N/A'}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
  `

  try {
    // The notification is the one that must not fail: it is the lead.
    await sgMail.send({
      to: 'r.benchouche1@gmail.com',
      from: 'contact@riadhben.com',
      replyTo: email,
      subject: 'New contact form submission',
      html: notification,
    })
  } catch (error) {
    console.error('contact: notification failed', error)
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 })
  }

  const confirmation = readConfirmationTemplate(firstName, lastName)
  if (confirmation) {
    try {
      await sgMail.send({
        to: email,
        from: 'contact@riadhben.com',
        subject: 'Thank you for your message!',
        html: confirmation,
      })
    } catch (error) {
      // The lead is already safe; a failed acknowledgement is not an error
      // the visitor should see.
      console.error('contact: confirmation failed', error)
    }
  }

  return NextResponse.json({ ok: true })
}
