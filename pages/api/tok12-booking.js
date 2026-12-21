// Next.js Pages Router. Only this server route knows the Apps Script credentials.
import { createHmac } from 'node:crypto'

export const config = { api: { bodyParser: { sizeLimit: '4kb' } }, maxDuration: 30 }

function formatLocal (time, zone) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short',
    timeZoneName: 'longOffset'
  }).formatToParts(time).map(x => [x.type, x.value]))
  const weekday = { Sun: '日', Mon: '一', Tue: '二', Wed: '三', Thu: '四', Fri: '五', Sat: '六' }
  return p.year + '-' + p.month + '-' + p.day + ' 周' + weekday[p.weekday] + ' ' +
    p.hour + ':' + p.minute + ' ' + p.timeZoneName.replace('GMT', 'UTC')
}

function validGuest (body) {
  if (!body || typeof body !== 'object' || body.website || body.consent !== true) return null
  const { name, email, zone, start, id, topic } = body
  if (typeof name !== 'string' || !/^[\p{L}\p{M} .’'·-]{1,40}$/u.test(name) || !/\p{L}/u.test(name)) return null
  if (typeof email !== 'string' || email.length > 150 || !/^[a-z0-9_+%.-]+@[a-z0-9.-]+\.[a-z]{2,63}$/i.test(email) || email.includes('..')) return null
  if (!Number.isInteger(topic) || topic < 0 || topic > 4) return null
  if (!Number.isSafeInteger(start) || start <= 0 || start > 4102444800000) return null
  if (typeof id !== 'string' || !/^[0-9a-f]{32}$/.test(id)) return null
  if (typeof zone !== 'string' || !/^[A-Za-z][A-Za-z0-9_+/-]{0,63}$/.test(zone)) return null
  try {
    const local = formatLocal(start, zone)
    return { start, name: name.trim(), email: email.trim(), topic, zone, local, id }
  } catch { return null }
}

function envValue (value) {
  const text = (value || '').trim()
  if (text.length >= 2 && (text[0] === '"' || text[0] === "'") && text.endsWith(text[0])) {
    return text.slice(1, -1).trim()
  }
  return text
}

export default async function handler (req, res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0')
  const fail = (status, code) => res.status(status).json({ ok: false, code })
  const writing = req.method === 'POST'
  if (req.method !== 'GET' && !writing) {
    res.setHeader('Allow', 'GET, POST')
    return fail(405, 'method')
  }
  // Never log the URL, the credential, the request body or Google's response.
  const setupError = reason => {
    console.error('[TOK12] ' + reason)
    return fail(503, 'setup')
  }
  const rawUrl = envValue(process.env.TOK12_SCRIPT_URL)
  const secret = envValue(process.env.TOK12_SCRIPT_SECRET)
  if (!rawUrl && !secret) return setupError('ENV_MISSING')
  if (!rawUrl) return setupError('URL_MISSING')
  // Reconstruct only the canonical Google web app URL. No arbitrary hosts,
  // query parameters, credentials, editor links or test deployments.
  const match = /^https:\/\/script\.google\.com\/macros\/(?:u\/\d+\/)?s\/([\w-]+)\/exec\/?$/.exec(rawUrl)
  if (!match) return setupError('URL_INVALID')
  const url = 'https://script.google.com/macros/s/' + match[1] + '/exec'
  if (!secret) return setupError('SECRET_MISSING')
  if (secret.length < 32 || /\s/.test(secret)) return setupError('SECRET_INVALID')
  const payload = { secret, action: writing ? 'book' : 'slots' }
  if (writing) {
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return fail(415, 'invalid')
    if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403, 'invalid')
    try {
      if (new URL(req.headers.origin).host !== req.headers.host) return fail(403, 'invalid')
    } catch { return fail(403, 'invalid') }
    const guest = validGuest(req.body)
    if (!guest) return fail(400, 'invalid')
    const ip = req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown'
    payload.ipKey = createHmac('sha256', secret).update(String(ip)).digest('hex').slice(0, 32)
    payload.guest = guest
  }
  try {
    const reply = await fetch(url, {
      method: 'POST', redirect: 'follow', cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(24000)
    })
    if (!reply.ok) {
      console.error('[TOK12] SCRIPT_HTTP_' + reply.status)
      return fail(503, 'service')
    }
    const data = await reply.json()
    if (!data.ok) {
      if (data.code === 'setup') return setupError('SCRIPT_SECRET_REJECTED')
      const codes = { busy: 409, invalid: 400, limit: 429, wait: 503, mail: 503, duplicate: 409 }
      const code = Object.hasOwn(codes, data.code) ? data.code : 'service'
      return fail(codes[code] || 503, code)
    }
    if (writing) {
      if (data.id !== payload.guest.id || data.start !== payload.guest.start) return fail(503, 'service')
      return res.status(200).json({ ok: true, id: data.id, start: data.start, pending: !!data.pending })
    }
    if (!Array.isArray(data.slots) || data.duration !== 20) return fail(503, 'service')
    return res.status(200).json({ ok: true, slots: data.slots.filter(Number.isSafeInteger), duration: 20 })
  } catch (error) {
    console.error(error instanceof SyntaxError ? '[TOK12] SCRIPT_NON_JSON' : '[TOK12] SCRIPT_UNREACHABLE')
    return fail(503, 'service')
  }
}
