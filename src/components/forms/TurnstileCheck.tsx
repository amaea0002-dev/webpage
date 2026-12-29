'use client'

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react'
import { TURNSTILE_ACTION, TURNSTILE_FIELD } from '@/lib/forms/turnstile'

type Turnstile = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string | undefined
  reset: (id: string) => void
  remove: (id: string) => void
}
declare global {
  interface Window { turnstile?: Turnstile }
}

export type TurnstileHandle = { reset: () => void; ready: () => boolean }

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

/** Cloudflare's check for automated submissions. It adds its own hidden token field to the form. */
export default function TurnstileCheck({ siteKey, ref }: { siteKey: string; ref: Ref<TurnstileHandle> }) {
  const container = useRef<HTMLDivElement>(null)
  const widget = useRef<string | undefined>(undefined)
  const [failed, setFailed] = useState(false)

  useImperativeHandle(ref, () => ({
    // A token works once, so any refused submission needs a new one.
    reset: () => { if (widget.current) window.turnstile?.reset(widget.current) },
    ready: () => Boolean(container.current?.querySelector<HTMLInputElement>(`[name="${TURNSTILE_FIELD}"]`)?.value),
  }), [])

  useEffect(() => {
    const element = container.current
    if (!element) return
    let cancelled = false
    const render = () => {
      if (cancelled || !window.turnstile) return
      widget.current = window.turnstile.render(element, {
        sitekey: siteKey,
        action: TURNSTILE_ACTION,
        theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
        size: element.clientWidth < 300 ? 'compact' : 'flexible',
        callback: () => setFailed(false),
        'error-callback': () => { setFailed(true) },
      })
    }
    let script: HTMLScriptElement | undefined
    if (window.turnstile) render()
    else {
      script = document.createElement('script')
      script.src = SCRIPT
      script.async = true
      script.onload = render
      script.onerror = () => { if (!cancelled) setFailed(true) }
      document.head.appendChild(script)
    }
    return () => {
      cancelled = true
      if (widget.current) window.turnstile?.remove(widget.current)
      widget.current = undefined
      script?.remove()
    }
  }, [siteKey])

  return (
    <div className="interest-turnstile">
      <div ref={container} />
      {failed && <p className="foot" role="status">The security check could not load. Please reload the page, or email <a href="mailto:hello@amaea.co.uk">hello@amaea.co.uk</a>.</p>}
      <noscript><p className="foot">The security check needs JavaScript. Please turn it on, or email your details to <a href="mailto:hello@amaea.co.uk">hello@amaea.co.uk</a>.</p></noscript>
    </div>
  )
}
