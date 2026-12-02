"use client";

import React, { useId, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  Sparkles,
} from "lucide-react";
import { useNewsletterSubscriptionState } from "@/components/newsletter/NewsletterSignupWidget";

interface NewsletterCtaCardProps {
  source?: string;
  headingLevel?: "h2" | "h3";
  eyebrow?: string;
  heading?: string;
  description?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterCtaCard({
  source = "learn_page_cta",
  headingLevel = "h2",
  eyebrow = "Outpace Aging • Free Weekly Briefing",
  heading = "Get Weekly Peer-Reviewed Longevity Breakthroughs",
  description = "Every Thursday, our science team distills the 5 most consequential aging biology studies alongside 1 evidence-backed protocol and 1 actionable modality—straight to your inbox.",
}: NewsletterCtaCardProps) {
  const headingId = useId();
  const inputId = useId();
  const hintId = useId();
  const feedbackId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const { isSubscribed, subscribedEmail, hydrated, markSubscribed } =
    useNewsletterSubscriptionState();

  const [email, setEmail] = useState("");
  const [hasBlurred, setHasBlurred] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const HeadingTag = headingLevel;

  const validateEmail = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Enter your email address to subscribe.";
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return "Enter a valid email address (for example, you@domain.com).";
    }
    return "";
  };

  const handleBlur = () => {
    const trimmed = email.trim();
    if (!trimmed) {
      setHasBlurred(false);
      setErrorMessage("");
      return;
    }
    setHasBlurred(true);
    setErrorMessage(validateEmail(trimmed));
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setEmail(next);
    if (errorMessage) {
      if (!next.trim() || EMAIL_PATTERN.test(next.trim())) {
        setErrorMessage("");
      }
    }
    if (status === "error") {
      setStatus("idle");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    const validationError = validateEmail(trimmed);
    if (validationError) {
      setHasBlurred(true);
      setErrorMessage(validationError);
      setStatus("error");
      inputRef.current?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/newsletter/subscribe/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          source,
          issueSlug: "latest",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) {
        throw new Error(
          data.message || "Could not complete signup. Please try again."
        );
      }

      markSubscribed(trimmed);
      setStatus("success");
      setEmail("");
      setHasBlurred(false);
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Could not complete signup. Please try again."
      );
      inputRef.current?.focus();
    }
  };

  const showAlreadySubscribed =
    hydrated && isSubscribed && status !== "success";

  return (
    <article
      aria-labelledby={headingId}
      className="newsletter-cta-card relative overflow-hidden rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-emerald-950/35 via-[#0B0E17]/95 to-cyan-950/30 p-6 sm:p-8 md:p-10 shadow-2xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(14,165,233,0.18)_0%,_transparent_70%)] blur-2xl"
      />

      <header className="relative z-10 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <HeadingTag
          id={headingId}
          className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight"
        >
          {heading}
        </HeadingTag>
      </header>

      <p className="relative z-10 text-sm sm:text-base text-white/75 leading-relaxed max-w-prose">
        {description}
      </p>

      <footer className="relative z-10 newsletter-cta-card__actions">
        {status === "success" || showAlreadySubscribed ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-bold text-white">
                  You&apos;re subscribed to Outpace Aging
                  {showAlreadySubscribed &&
                  subscribedEmail &&
                  subscribedEmail !== "subscriber@beehiiv"
                    ? ` (${subscribedEmail})`
                    : ""}
                  .
                </p>
                <p className="text-xs text-white/70">
                  New peer-reviewed briefings arrive every Thursday.
                </p>
              </div>
            </div>

            <Link
              href="/newsletter/"
              className="newsletter-cta-card__btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 hover:opacity-95 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-levl-cyan)]"
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Browse Outpace Aging</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <form
            method="POST"
            action="/api/newsletter/subscribe/"
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby={headingId}
            className="space-y-3"
          >
            <input type="hidden" name="source" value={source} />
            <input type="hidden" name="issueSlug" value="latest" />

            <div className="space-y-1.5">
              <label
                htmlFor={inputId}
                className="block text-sm font-semibold text-white"
              >
                Email address{" "}
                <span className="text-emerald-300" aria-hidden="true">
                  *
                </span>
              </label>
              <p id={hintId} className="text-xs text-white/60">
                Free every Thursday. Unsubscribe anytime.
              </p>
              <input
                ref={inputRef}
                id={inputId}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="none"
                enterKeyHint="done"
                required
                value={email}
                onChange={handleInput}
                onBlur={handleBlur}
                aria-invalid={Boolean(errorMessage) && hasBlurred}
                aria-describedby={
                  errorMessage ? `${hintId} ${feedbackId}` : hintId
                }
                placeholder="you@domain.com"
                className={`newsletter-cta-card__input w-full rounded-xl border bg-slate-950/90 px-4 py-3 text-white placeholder:text-slate-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-levl-cyan)] ${
                  errorMessage
                    ? "border-rose-400"
                    : "border-white/20 hover:border-white/35"
                }`}
              />
            </div>

            <div id={feedbackId} aria-live="polite" className="min-h-[1rem]">
              {errorMessage && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-400">
                  <AlertCircle
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{errorMessage}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="newsletter-cta-card__btn flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/15 hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {status === "submitting" ? "Subscribing..." : "Subscribe Free"}
                </span>
              </button>

              <Link
                href="/newsletter/"
                className="newsletter-cta-card__btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/30 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-levl-cyan)]"
              >
                <span>Browse Outpace Aging</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </form>
        )}
      </footer>
    </article>
  );
}
