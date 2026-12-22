import { createMiddleware, createStart } from '@tanstack/react-start'

/**
 * Optional HTTP Basic Auth for the whole app.
 * Turned on when both BASIC_AUTH_USER and BASIC_AUTH_PASSWORD are set (e.g. in Coolify).
 */
const basicAuth = createMiddleware().server(({ request, next }) => {
  const user = process.env.BASIC_AUTH_USER
  const pass = process.env.BASIC_AUTH_PASSWORD
  if (!user || !pass) return next()

  const header = request.headers.get('authorization') ?? ''
  if (header.startsWith('Basic ')) {
    let decoded = ''
    try {
      decoded = atob(header.slice(6))
    } catch {
      // malformed header: fall through to 401
    }
    const sep = decoded.indexOf(':')
    if (sep !== -1 && safeEqual(decoded.slice(0, sep), user) && safeEqual(decoded.slice(sep + 1), pass)) {
      return next()
    }
  }

  return new Response('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Ububa Invoice", charset="UTF-8"' },
  })
})

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

export const startInstance = createStart(() => ({
  requestMiddleware: [basicAuth],
}))
