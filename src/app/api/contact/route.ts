import { NextRequest, NextResponse } from 'next/server';

const CLINIC_EMAIL = 'hello@skmdclinic.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  concern?: string;
  message?: string;
  _honey?: string;
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  // Silently accept honeypot bot submissions without forwarding
  if (body._honey && body._honey.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: 'filtered' });
  }

  const name = (body.name ?? '').trim();
  const phone = (body.phone ?? '').trim();
  const email = (body.email ?? '').trim();
  const concern = (body.concern ?? '').trim();
  const message = (body.message ?? '').trim();

  if (!name || !phone || !email || !concern || !message) {
    return NextResponse.json(
      { ok: false, error: 'Please complete all required fields.' },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from:
          process.env.RESEND_FROM_EMAIL ||
          'SK|MD Clinic Enquiries <onboarding@resend.dev>',
        to: [CLINIC_EMAIL],
        reply_to: email,
        subject: `New SK|MD Clinic Enquiry — ${concern} (${name})`,
        text: [
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          `Area of Concern: ${concern}`,
          '',
          'Message:',
          message,
        ].join('\n'),
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: 'Unable to send email at this moment.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, mode: 'resend' });
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint && !formspreeEndpoint.includes('placeholder')) {
    const res = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, phone, email, concern, message }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: 'Unable to deliver enquiry right now.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, mode: 'formspree' });
  }

  // No server-side email secret configured; client proceeds with FormSubmit AJAX delivery
  return NextResponse.json({ ok: true, mode: 'formsubmit' });
}
