"use client";

import { useEffect, useState } from "react";
import { readCookieConsent, writeCookieConsent } from "@/components/analytics/AnalyticsLoader";

function clearAnalyticsCookies() {
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0]?.trim();
    if (name && (/^_ga/.test(name) || /^_gid/.test(name) || /^_gat/.test(name))) {
      document.cookie = `${name}=; Max-Age=0; Path=/`;
    }
  });
}

export function CookiePreferences() {
  const [choice, setChoice] = useState<string>("Not selected");
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID?.trim();
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  const analyticsConfigured = Boolean(ga4Id || gtmId);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setChoice(readCookieConsent() ?? "Not selected");
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function choose(value: "accepted" | "rejected") {
    writeCookieConsent(value);
    setChoice(value);
    if (value === "rejected") {
      clearAnalyticsCookies();
      window.location.reload();
    }
  }

  return (
    <section className="mt-6 rounded-xl border border-brand-border bg-brand-card p-5" aria-labelledby="cookie-preferences-heading">
      <h2 id="cookie-preferences-heading" className="text-lg font-bold text-brand-text">Analytics preference</h2>
      <p className="mt-2 text-sm text-brand-secondary">
        Current choice: <strong className="text-brand-text">{choice}</strong>
      </p>
      {!analyticsConfigured ? (
        <p className="mt-3 text-sm text-brand-secondary">Analytics IDs are not currently configured, so optional analytics is inactive.</p>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => choose("rejected")} className="min-h-11 rounded-lg border border-brand-border px-4 text-xs font-semibold text-brand-text hover:bg-brand-elevated">
            Reject optional analytics
          </button>
          <button type="button" onClick={() => choose("accepted")} className="min-h-11 rounded-lg bg-brand-accent px-4 text-xs font-semibold text-brand-background hover:bg-brand-accent-hover">
            Accept optional analytics
          </button>
        </div>
      )}
    </section>
  );
}
