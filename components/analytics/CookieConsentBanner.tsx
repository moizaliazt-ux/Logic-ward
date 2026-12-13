"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import {
  readCookieConsent,
  writeCookieConsent,
  type CookieConsent,
} from "@/components/analytics/AnalyticsLoader";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID?.trim();
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();

  useEffect(() => {
    if (!(ga4Id || gtmId)) return;
    const frame = window.requestAnimationFrame(() => {
      setVisible(readCookieConsent() === null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [ga4Id, gtmId]);

  function choose(value: CookieConsent) {
    writeCookieConsent(value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-3xl rounded-2xl border border-brand-border bg-brand-card p-5 shadow-xl sm:left-auto sm:right-6"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-accent" />
        <div>
          <h2 className="text-sm font-semibold text-brand-text">Analytics cookies</h2>
          <p className="mt-1 text-xs leading-5 text-brand-secondary">
            GA4 or Google Tag Manager is configured. Analytics will load only if you accept optional analytics cookies.
            {" "}
            <Link href="/cookies" className="text-brand-accent underline">Review cookie preferences</Link>.
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="min-h-11 rounded-lg border border-brand-border px-4 text-xs font-semibold text-brand-text hover:bg-brand-elevated"
        >
          Reject optional
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="min-h-11 rounded-lg bg-brand-accent px-4 text-xs font-semibold text-brand-background hover:bg-brand-accent-hover"
        >
          Accept analytics
        </button>
      </div>
    </aside>
  );
}
