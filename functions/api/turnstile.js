// GET  /api/turnstile — public site key from env, or { enabled: false }.
// POST /api/turnstile — Siteverify for the quote form.
//
// The quote form is still mailto: (no lead is stored here). When a Turnstile
// site key is bound, the page asks for the widget and, on submit, posts the
// token here before opening the visitor's mail app. The secret never leaves
// the Pages Function. Keys are not in this repo: bind TURNSTILE_SITE_KEY
// (public) and TURNSTILE_SECRET (secret) on the Pages project. With neither
// set, GET reports disabled and the form keeps working on the honeypot alone.

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const ACTION = 'quote';
const DEFAULT_HOSTS = [
  'chumbleysdetailing.com',
  'www.chumbleysdetailing.com',
  'chumbleys.pages.dev',
];

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  });

const siteKeyOf = (env) => String(env.TURNSTILE_SITE_KEY || '').trim();
const secretOf = (env) => String(env.TURNSTILE_SECRET || '').trim();

function allowedHost(hostname, env) {
  const listed = String(env.TURNSTILE_HOSTNAMES || '')
    .split(',')
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  const hosts = listed.length ? listed : DEFAULT_HOSTS;
  const host = String(hostname || '').toLowerCase();
  if (hosts.includes(host)) return true;
  // Preview deployments: <hash>.chumbleys.pages.dev
  if (!listed.length && host.endsWith('.chumbleys.pages.dev')) return true;
  return false;
}

export async function onRequestGet({ env }) {
  const siteKey = siteKeyOf(env);
  if (!siteKey) return json({ enabled: false, siteKey: null });
  return json({ enabled: true, siteKey, action: ACTION });
}

export async function onRequestPost({ request, env }) {
  const siteKey = siteKeyOf(env);
  const secret = secretOf(env);

  // Widget is off: nothing to verify. The form still has its honeypot.
  if (!siteKey && !secret) return json({ ok: true, skipped: true });

  // Half-configured is a deploy mistake: fail closed rather than skip.
  if (!siteKey || !secret) return json({ ok: false, error: 'unconfigured' }, 503);

  let token = '';
  const type = request.headers.get('content-type') || '';
  try {
    if (type.includes('application/json')) {
      const body = await request.json();
      token = typeof body?.token === 'string' ? body.token : '';
    } else {
      const form = await request.formData();
      const v = form.get('cf-turnstile-response') || form.get('token');
      token = typeof v === 'string' ? v : '';
    }
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  if (!token || token.length > 2048) return json({ ok: false, error: 'missing_token' }, 403);

  let result;
  try {
    const r = await fetch(SITEVERIFY, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret,
        response: token,
        remoteip: request.headers.get('CF-Connecting-IP') || '',
      }),
    });
    if (!r.ok) throw new Error(`siteverify ${r.status}`);
    result = await r.json();
  } catch {
    return json({ ok: false, error: 'verify_failed' }, 403);
  }

  if (
    result.success !== true ||
    result.action !== ACTION ||
    !allowedHost(result.hostname, env)
  ) {
    return json({ ok: false, error: 'forbidden' }, 403);
  }

  return json({ ok: true });
}
