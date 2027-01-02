import { createCipheriv, createDecipheriv, createHmac } from 'node:crypto'

type Environment = Record<string, string | undefined>

const SITE = 'https://amaea.co.uk'
const TAG = 16
const IV = 12

const key = (secret: string, use: string) => createHmac('sha256', secret).update(`amaea-unsubscribe/${use}`).digest()
const secretFrom = (env: Environment) => {
  const secret = env.UNSUBSCRIBE_SECRET
  return secret && secret.length >= 32 ? secret : null
}

/** The address, sealed so it cannot be read in a log or swapped for another.
 * The same address always gives the same token, so a retried email is identical. */
export function unsubscribeToken(email: string, env: Environment): string | null {
  const secret = secretFrom(env)
  if (!secret) return null
  const address = email.trim().toLowerCase()
  const iv = createHmac('sha256', key(secret, 'iv')).update(address).digest().subarray(0, IV)
  const cipher = createCipheriv('aes-256-gcm', key(secret, 'seal'), iv, { authTagLength: TAG })
  const sealed = Buffer.concat([cipher.update(address, 'utf8'), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), sealed]).toString('base64url')
}

/** The address inside a token we made, or null for anything else. */
export function readUnsubscribeToken(token: unknown, env: Environment): string | null {
  const secret = secretFrom(env)
  if (!secret || typeof token !== 'string' || !/^[\w-]{40,600}$/.test(token)) return null
  try {
    const bytes = Buffer.from(token, 'base64url')
    const decipher = createDecipheriv('aes-256-gcm', key(secret, 'seal'), bytes.subarray(0, IV), { authTagLength: TAG })
    decipher.setAuthTag(bytes.subarray(IV, IV + TAG))
    return Buffer.concat([decipher.update(bytes.subarray(IV + TAG)), decipher.final()]).toString('utf8')
  } catch { return null }
}

/** The page a person opens, and the address an email app's own button posts to. */
export function unsubscribeLinks(email: string, env: Environment): { page: string; oneClick: string } | null {
  const token = unsubscribeToken(email, env)
  return token ? { page: `${SITE}/unsubscribe?t=${token}`, oneClick: `${SITE}/api/unsubscribe?t=${token}` } : null
}
