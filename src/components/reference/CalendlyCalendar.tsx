"use client";

import { useEffect, useRef, useState } from "react";
import { calendlyPrefilledUrl, isCalendlyReadyMessage } from "@/lib/booking";

declare global {
  interface Window {
    Calendly?: { initInlineWidget: (options: { url: string; parentElement: HTMLElement; resize: boolean }) => void };
  }
}

/** Mount only after the visitor chooses to load the external booking service.
 * Calendly receives the name and email given here, and nothing else. */
export default function CalendlyCalendar({ url, name, email }: { url: string; name: string; email: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed" | "slow">("loading");
  useEffect(() => {
    const parent = container.current;
    if (!parent) return;
    // Capture the chosen appearance at loading time. Theme switching must not
    // reload a booking form while the visitor is entering business details.
    const dark = document.documentElement.dataset.theme === "dark";
    parent.parentElement?.setAttribute("data-calendar-theme", dark ? "dark" : "light");
    const renderUrl = calendlyPrefilledUrl(url, dark ? "dark" : "light", { name, email });
    let cancelled = false;
    let script: HTMLScriptElement | undefined;
    const timeout = window.setTimeout(() => { if (!cancelled) setStatus("slow"); }, 15000);
    const ready = () => { if (!cancelled) { window.clearTimeout(timeout); setStatus("ready"); } };
    const observer = new MutationObserver(() => {
      const frame = parent.querySelector("iframe");
      if (frame) {
        frame.title = "Book a chat with Hasna on Calendly";
      }
    });
    observer.observe(parent, { childList: true });
    const message = (event: MessageEvent) => {
      if (!isCalendlyReadyMessage(event, parent.querySelector("iframe")?.contentWindow)) return;
      ready();
    };
    window.addEventListener("message", message);
    function initialise() {
      if (cancelled || !window.Calendly || !renderUrl) return;
      // Official widget supports hiding the profile photo and event details.
      window.Calendly.initInlineWidget({ url: renderUrl, parentElement: parent!, resize: true });
    }
    if (window.Calendly) initialise();
    else {
      script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.onload = initialise;
      script.onerror = () => { if (!cancelled) { window.clearTimeout(timeout); setStatus("failed"); } };
      document.head.appendChild(script);
    }
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      observer.disconnect();
      window.removeEventListener("message", message);
      script?.remove();
      parent.replaceChildren();
    };
  }, [url, name, email]);

  return <div className="booking-calendar-shell">
    <p role="status" className={`booking-calendar-status${status === "ready" ? " sr-only" : ""}`}>{status === "loading" ? "Loading the booking calendar…" : status === "failed" ? "The calendar could not load. Use the separate Calendly link below or email hello@amaea.co.uk." : status === "slow" ? "Taking longer than expected? You can use the separate Calendly link below." : "Calendar loaded. Choose a time to continue."}</p>
    <div ref={container} className="booking-calendar" />
  </div>;
}
