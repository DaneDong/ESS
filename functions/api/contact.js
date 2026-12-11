// Cloudflare Pages Function: POST /api/contact
// Sends the inquiry email via Resend, optionally verified by Cloudflare Turnstile.
//
// Environment variables (set in Cloudflare Pages -> Settings -> Environment variables):
//   RESEND_API_KEY          (required) Resend API key
//   CONTACT_FROM            (optional) sender, default: Energy Storage Science <noreply@energystoragescience.com>
//   CONTACT_TO              (optional) recipient, default: service@energystoragescience.com
//   TURNSTILE_SECRET_KEY    (optional) if set, the submitted token is verified; requires the public site key
//   PUBLIC_TURNSTILE_SITE_KEY is a frontend variable, NOT used here.
//
// Secrets are read from env only and never committed.

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json' },
  });

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ''));

export async function onRequestPost({ request, env }) {
  const envVars = env ?? {};

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const company = String(body.company || '').trim();
  const message = String(body.message || '').trim();

  if (!name || !isEmail(email) || !message) {
    return json({ ok: false, error: 'missing_fields' }, 400);
  }
  if (name.length > 200 || message.length > 10000) {
    return json({ ok: false, error: 'too_long' }, 400);
  }

  // Turnstile is only enforced when the secret key is configured.
  if (envVars.TURNSTILE_SECRET_KEY) {
    const ip = request.headers.get('CF-Connecting-IP') || undefined;
    const form = new FormData();
    form.set('secret', envVars.TURNSTILE_SECRET_KEY);
    form.set('response', String(body.turnstileToken || ''));
    if (ip) form.set('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
    });
    const result = await res.json();
    if (!result.success) {
      return json({ ok: false, error: 'captcha_failed' }, 403);
    }
  }

  const apiKey = envVars.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY not configured');
    return json({ ok: false, error: 'server_misconfigured' }, 500);
  }

  const from = envVars.CONTACT_FROM || 'Energy Storage Science <noreply@energystoragescience.com>';
  const to = envVars.CONTACT_TO || 'service@energystoragescience.com';

  let res;
  try {
    res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[BMS inquiry] ${name}${company ? ` (${company})` : ''}`,
        text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || '-'}\n\n${message}`,
      }),
    });
  } catch (error) {
    console.error('Resend request failed:', error?.message || error);
    return json({ ok: false, error: 'send_failed' }, 502);
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    console.error('Resend error:', res.status, detail);
    return json({ ok: false, error: 'send_failed' }, 502);
  }

  return json({ ok: true });
}
