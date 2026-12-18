"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import {
  AUDIENCES, FUND_STAGES, STARTUP_STAGES, introductionRequestSchema,
} from "@/lib/introduction-request";
import { SmsConsentField } from "@/components/forms/SmsConsentField";

type Audience = (typeof AUDIENCES)[number];
type Status = "idle" | "submitting" | "success";

const choices = {
  startup: {
    label: "Company",
    company: "Company name",
    role: "Founder",
    stages: STARTUP_STAGES,
    stage: "Current stage",
    amount: "Target raise",
    amountHint: "$2.5M",
    sector: "Sector",
    sectorHint: "Healthcare, medical devices",
  },
  "fund-manager": {
    label: "Fund",
    company: "Fund name",
    role: "Managing partner",
    stages: FUND_STAGES,
    stage: "Fund number",
    amount: "Target fund size",
    amountHint: "$25M",
    sector: "Investment focus",
    sectorHint: "Pre-seed and seed software companies",
  },
};

export function IntroductionForm() {
  const [audience, setAudience] = useState<Audience>("startup");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [showTexts, setShowTexts] = useState(false);
  const confirmation = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("about") === "fund-manager") {
      setAudience("fund-manager");
    }
  }, []);

  useEffect(() => {
    if (status === "success") confirmation.current?.focus();
  }, [status]);

  const copy = choices[audience];
  const sending = status === "submitting";

  function onStart() {
    if (started.current) return;
    started.current = true;
    track("Introduction form started", { audience });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setError(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    const result = introductionRequestSchema.safeParse({
      ...Object.fromEntries(data.entries()),
      audience,
      smsConsent: data.get("smsConsent") === "on",
      pageUrl: window.location.href.slice(0, 500),
    });
    if (!result.success) {
      const issue = result.error.issues[0];
      const field = form.elements.namedItem(String(issue.path[0]));
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) {
        const details = field.closest("details");
        if (details) details.open = true;
        field.focus();
        field.setCustomValidity(issue.message);
        field.reportValidity();
        // A change to a related control (e.g. SMS consent) may also resolve the error.
        form.addEventListener("input", () => field.setCustomValidity(""), { once: true });
        form.addEventListener("click", () => field.setCustomValidity(""), { once: true });
      } else {
        setError(issue.message);
      }
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/request-introduction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const body = await res.json().catch(() => null) as { ok?: boolean; error?: string } | null;
      if (res.ok && body?.ok) {
        setStatus("success");
        track("Introduction request sent", { audience });
        return;
      }
      setError(body?.error || "We couldn’t send your request. Please try again.");
    } catch {
      setError("We couldn’t confirm delivery. Check your connection and try again.");
    }
    setStatus("idle");
    track("Introduction request failed", { audience });
  }

  if (status === "success") {
    return (
      <div className="intro-confirm" ref={confirmation} role="status" tabIndex={-1}>
        <h2 className="display">We’ve received your request.</h2>
        <p>Our team will review your {audience === "startup" ? "company" : "fund"}. If there’s a fit, we’ll email you within one business day to arrange a call.</p>
        <Link href="/case-studies" className="text-link">Read founder stories</Link>
      </div>
    );
  }

  return (
    <form className="intro-form" onSubmit={onSubmit} onInput={onStart} method="post" aria-busy={sending}>
      <p>If your raise fits our network, we’ll email you within one business day.</p>
      <fieldset disabled={sending}>
        <legend className="sr-only">Tell us about your raise</legend>
        <div className="intro-types" role="group" aria-label="Type of raise">
          <span>Raising for a</span>
          {AUDIENCES.map((value) => (
            <button key={value} type="button" aria-pressed={audience === value}
              onClick={() => setAudience(value)}>
              {choices[value].label}
            </button>
          ))}
        </div>
        <div className="intro-fields">
          <label>Full name
            <input name="name" required minLength={2} maxLength={120} autoComplete="name" />
          </label>
          <label>Work email
            <input name="email" required type="email" autoComplete="email" maxLength={200} />
          </label>
          <label>{copy.company}
            <input name="company" required autoComplete="organization" maxLength={160} />
          </label>
          <label>Your role
            <input name="role" required autoComplete="organization-title" maxLength={120} placeholder={copy.role} />
          </label>
          <label>{copy.stage}
            <select key={audience} name="stage" required defaultValue="">
              <option value="" disabled>Select</option>
              {copy.stages.map((stage) => <option key={stage} value={stage}>{stage}</option>)}
            </select>
          </label>
          <label>{copy.amount}
            <input name="amount" required maxLength={120} placeholder={copy.amountHint} />
          </label>
          <label className="intro-full">{copy.sector}
            <input name="sector" required maxLength={160} placeholder={copy.sectorHint} />
          </label>
        </div>
        <details className="intro-extra">
          <summary>Add a deck or notes (optional)</summary>
          <div className="intro-fields">
            <label className="intro-full">Deck link
              <input name="deckUrl" type="url" maxLength={500} placeholder="https://" />
            </label>
            <label className="intro-full">Notes
              <textarea name="notes" maxLength={4000} rows={3} placeholder="Timeline, traction or other context" />
            </label>
          </div>
        </details>
        <button aria-expanded={showTexts} aria-controls="intro-texts" className="intro-text-toggle" type="button"
          onClick={() => setShowTexts(!showTexts)}>
          {showTexts ? "Remove text updates" : "Get text updates (optional)"}
        </button>
        <div id="intro-texts">
          {showTexts && (
            <>
              <div className="intro-fields">
                <label className="intro-full">Mobile number (optional)
                  <input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="(305) 555-0100" />
                </label>
              </div>
              <SmsConsentField />
              <p>
                Texts are optional and separate from your request. Already in
                touch with us? You can also opt in on the{" "}
                <Link href="/sms-opt-in" className="text-link">text message opt-in page</Link>.
              </p>
            </>
          )}
        </div>
        <div aria-hidden="true" hidden>
          <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </fieldset>
      {error && <p role="alert">{error} You can also <a href="mailto:bryce@investorsignals.co" className="text-link">email our team</a>.</p>}
      <div className="intro-send">
        <button type="submit" disabled={sending} className="btn">{sending ? "Sending…" : "Send request"}</button>
        <p>We only share materials with matched investors, with your consent.</p>
      </div>
    </form>
  );
}
