type Environment = Record<string, string | undefined>

export type TrackerRow = {
  date: string; source: string; name: string; role: string; firm: string; email: string
  clients: string; crm: string; start: string; heard: string; needs: string; message: string
  consent: string; reference: string; status: string
}
export type TrackerResult = 'off' | 'recorded' | 'misconfigured' | 'failed'

/** Only a Google Apps Script web app may receive enquiry details. */
export function trackerUrl(value: string | undefined): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && url.host === 'script.google.com' && !url.username && !url.password && url.pathname.startsWith('/macros/') ? url.href : null
  } catch { return null }
}

/**
 * Append one row to the team's sheet (see docs/ENQUIRY-TRACKER.md). The email
 * is the primary record, so this reports a problem but never throws.
 */
export const recordInTracker = (row: TrackerRow, env: Environment, send: typeof fetch) => tellTracker({ row }, env, send)

/** Mark every row for this address as unsubscribed. 'recorded' means at least one was found. */
export const unsubscribeInTracker = (email: string, env: Environment, send: typeof fetch) => tellTracker({ unsubscribe: email }, env, send)

async function tellTracker(change: { row: TrackerRow } | { unsubscribe: string }, env: Environment, send: typeof fetch): Promise<TrackerResult> {
  if (!env.ENQUIRY_TRACKER_URL && !env.ENQUIRY_TRACKER_SECRET) return 'off'
  const url = trackerUrl(env.ENQUIRY_TRACKER_URL)
  if (!url || !env.ENQUIRY_TRACKER_SECRET) return 'misconfigured'
  const signal = AbortSignal.timeout(10_000)
  try {
    let response = await send(url, {
      method: 'POST',
      // Apps Script cannot read request headers, so the secret travels in the body.
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: env.ENQUIRY_TRACKER_SECRET, ...change }),
      redirect: 'manual',
      signal,
    })
    // Apps Script runs, then hands back its answer from a second Google address.
    // Follow only that hop, with no body.
    if (response.status === 302) {
      const next = new URL(response.headers.get('location') ?? '', url)
      if (next.protocol !== 'https:' || next.host !== 'script.googleusercontent.com') return 'failed'
      response = await send(next.href, { redirect: 'error', signal })
    }
    if (!response.ok) return 'failed'
    return (await response.json() as { ok?: unknown }).ok === true ? 'recorded' : 'failed'
  } catch {
    return 'failed'
  }
}
