"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const STORAGE_KEY = "compli-analytics-consent";
const OPEN_EVENT = "compli:cookie-settings";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readChoice(): Choice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null; // Storage is blocked; ask again next visit.
  }
}

/**
 * Records an event in Google Analytics. Does nothing unless the visitor has
 * accepted analytics, because the script is not loaded before that.
 * @param name - Event name, for example "generate_lead".
 * @param params - Extra fields to send with the event. Never pass personal data.
 * @returns nothing.
 */
export function track(name: string, params?: Record<string, string | number>): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") window.gtag("event", name, params ?? {});
}

/**
 * Asks the visitor whether to allow analytics again, from anywhere on the page.
 * @returns nothing.
 */
export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/**
 * Google Analytics, loaded only after the visitor says yes. With no
 * measurement id configured this renders nothing at all, banner included.
 */
export function Analytics({ measurementId }: { measurementId?: string }) {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    const saved = readChoice();
    // Reading storage has to wait for the browser, so this cannot be the initial state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(saved);
    setAsking(saved === null);
    const reopen = () => setAsking(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!measurementId) return null;

  function decide(next: Choice) {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage is blocked; the choice lasts for this page only.
    }
    // Turning analytics off after it has loaded needs a fresh page to stop the script.
    if (next === "denied" && choice === "granted") {
      window.location.reload();
      return;
    }
    setChoice(next);
    setAsking(false);
  }

  return (
    <>
      {choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${measurementId}', { anonymize_ip: true });`}
          </Script>
        </>
      )}
      {asking && (
        <div role="dialog" aria-label="Analytics cookies" className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-xl rounded-2xl border border-[color:var(--hair-strong)] bg-[color:var(--surface)] p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:inset-x-auto sm:right-6 sm:bottom-6">
          <p className="text-sm leading-relaxed text-[color:var(--text-dim)]">
            May we count your visit? We use Google Analytics to see which pages are read. Nothing is loaded unless you say yes. Details in
            the{" "}
            <a href="/privacy" className="text-[color:var(--text)] underline underline-offset-4">
              privacy policy
            </a>
            .
          </p>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => decide("granted")} className="rounded-full bg-[color:var(--text)] px-4 py-2 text-sm font-medium text-[color:var(--bg)] transition hover:bg-white">
              Allow analytics
            </button>
            <button type="button" onClick={() => decide("denied")} className="rounded-full border border-[color:var(--hair-strong)] px-4 py-2 text-sm text-[color:var(--text)] transition hover:border-white/30">
              No thanks
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Footer control for changing the analytics choice later. Hidden when analytics is not configured. */
export function CookieSettingsButton({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;
  return (
    <button type="button" onClick={openCookieSettings} className="hover:text-[color:var(--text)] transition-colors">
      Cookie settings
    </button>
  );
}
