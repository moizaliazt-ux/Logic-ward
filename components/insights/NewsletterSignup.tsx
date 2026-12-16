"use client";

import { FormEvent, useState } from "react";
import { trackLogicwardEvent } from "@/lib/analytics";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.trim())) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("Please confirm your newsletter consent.");
      return;
    }
    setStatus("loading");
    setMessage("");

    const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_API_URL;
    if (!endpoint) {
      setStatus("error");
      setMessage("Newsletter delivery is not configured.");
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, _hp_website: "" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not process the subscription.");
      setStatus("success");
      trackLogicwardEvent("newsletter_subscription_request", {
        source: "insights_page",
      });
      setEmail("");
      setConsent(false);
      setMessage(
        result.message ||
        (result.stored
          ? "Your subscription was saved."
          : "Your subscription request was accepted."),
      );
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "We could not process the subscription.");
    }
  }

  return (
    <div className="rounded-2xl border border-brand-border bg-brand-card p-6">
      <h2 className="text-xl font-bold text-brand-text">Logicward newsletter</h2>
      <p className="mt-2 text-sm leading-6 text-brand-secondary">
        Receive occasional updates about software, infrastructure, marketing, and agency insights.
      </p>
      {status === "success" ? (
        <p role="status" className="mt-5 text-sm text-brand-accent">{message}</p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <label htmlFor="newsletter-email" className="block text-xs font-mono uppercase tracking-wider text-brand-text">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? "newsletter-status" : undefined}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
            className="min-h-11 w-full rounded-lg border border-brand-border bg-brand-background px-4 text-sm text-brand-text outline-none focus:border-brand-accent"
          />
          <label htmlFor="newsletter-consent" className="flex items-start gap-2 text-xs leading-5 text-brand-secondary">
            <input
              id="newsletter-consent"
              type="checkbox"
              required
              aria-describedby={status === "error" ? "newsletter-status" : undefined}
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-0.5 accent-brand-accent"
            />
            <span>I consent to receiving Logicward newsletter updates.</span>
          </label>
          {status === "error" && <p id="newsletter-status" role="alert" className="text-xs text-brand-accent">{message}</p>}
          <button
            type="submit"
            disabled={status === "loading"}
            className="min-h-11 rounded-lg bg-brand-accent px-5 py-2 text-sm font-semibold text-brand-background hover:bg-brand-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? "Submitting..." : "Request subscription"}
          </button>
        </form>
      )}
    </div>
  );
}
