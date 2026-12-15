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
import {
  HONEYPOT_CONTAINER_STYLE,
  useNewsletterSubmit,
} from "@/lib/newsletter/clientSubscribe";

interface NewsletterCtaCardProps {
  source?: string;
  headingLevel?: "h2" | "h3";
  eyebrow?: string;
  heading?: string;
  description?: string;
  editorialTheme?: "light" | "dark";
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterCtaCard({
  source = "learn_page_cta",
  headingLevel = "h2",
  eyebrow = "Outpace Aging • Free Weekly Briefing",
  heading = "Get Weekly Peer-Reviewed Longevity Breakthroughs",
  description = "Every Thursday, our science team distills the 5 most consequential aging biology studies alongside 1 evidence-backed protocol and 1 actionable modality—straight to your inbox.",
  editorialTheme,
}: NewsletterCtaCardProps) {
  const isEditorialLight = editorialTheme === "light";
  const isEditorialDark = editorialTheme === "dark";
  const isEditorial = Boolean(editorialTheme);
  const headingId = useId();
  const inputId = useId();
  const hintId = useId();
  const feedbackId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const { isSubscribed, subscribedEmail, hydrated, markSubscribed } =
    useNewsletterSubscriptionState();

  const { submit } = useNewsletterSubmit();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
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
      await submit({
        email: trimmed,
        source,
        issueSlug: "latest",
        company,
      });

      markSubscribed(trimmed);
      setStatus("success");
      setEmail("");
      setCompany("");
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

  const cardSurfaceClass = isEditorialLight
    ? "newsletter-cta-card relative overflow-hidden rounded-2xl border border-[#E2E6E2] bg-[#FFFFFF] p-6 sm:p-8"
    : isEditorialDark
    ? "newsletter-cta-card relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E131B] p-6 sm:p-8"
    : "newsletter-cta-card relative overflow-hidden rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-emerald-950/35 via-[#0B0E17]/95 to-cyan-950/30 p-6 sm:p-8 md:p-10 shadow-2xl";

  return (
    <article aria-labelledby={headingId} className={cardSurfaceClass}>
      {!isEditorial && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(14,165,233,0.18)_0%,_transparent_70%)] blur-2xl"
        />
      )}

      <header className="relative z-10 space-y-2.5">
        {isEditorial ? (
          <div
            className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
              isEditorialLight ? "text-[#047857]" : "text-[#10B981]"
            }`}
          >
            {eyebrow}
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        )}
        <HeadingTag
          id={headingId}
          className={
            isEditorialLight
              ? "text-2xl sm:text-[1.75rem] font-medium tracking-[-0.02em] text-[#141918] leading-tight"
              : isEditorialDark
              ? "text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.025em] text-[#F3F5F7] leading-tight"
              : "text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight"
          }
          style={
            isEditorialLight
              ? {
                  fontFamily:
                    '"Iowan Old Style", "New York", Georgia, "Times New Roman", serif',
                }
              : undefined
          }
        >
          {heading}
        </HeadingTag>
      </header>

      <p
        className={`relative z-10 text-sm sm:text-[0.95rem] leading-relaxed max-w-prose ${
          isEditorialLight
            ? "text-[#64706B]"
            : isEditorialDark
            ? "text-[#7D8A9C]"
            : "text-white/75"
        }`}
      >
        {description}
      </p>

      <footer className="relative z-10 newsletter-cta-card__actions">
        {status === "success" || showAlreadySubscribed ? (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border p-4 space-y-3 ${
              isEditorialLight
                ? "border-[#E2E6E2] bg-[#F8F9F7]"
                : isEditorialDark
                ? "border-white/[0.08] bg-[#141B26]"
                : "rounded-2xl border-emerald-400/30 bg-emerald-500/10"
            }`}
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className={`h-5 w-5 shrink-0 mt-0.5 ${
                  isEditorialLight
                    ? "text-[#059669]"
                    : isEditorialDark
                    ? "text-[#10B981]"
                    : "text-emerald-400"
                }`}
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p
                  className={`text-sm font-semibold ${
                    isEditorialLight
                      ? "text-[#141918]"
                      : isEditorialDark
                      ? "text-[#F3F5F7]"
                      : "font-bold text-white"
                  }`}
                >
                  You&apos;re subscribed to Outpace Aging
                  {showAlreadySubscribed &&
                  subscribedEmail &&
                  subscribedEmail !== "subscriber@beehiiv"
                    ? ` (${subscribedEmail})`
                    : ""}
                  .
                </p>
                <p
                  className={`text-xs ${
                    isEditorialLight
                      ? "text-[#64706B]"
                      : isEditorialDark
                      ? "text-[#7D8A9C]"
                      : "text-white/70"
                  }`}
                >
                  New peer-reviewed briefings arrive every Thursday.
                </p>
              </div>
            </div>

            <Link
              href="/newsletter/"
              className={
                isEditorialLight
                  ? "newsletter-cta-card__btn inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#141918] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#232C2A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                  : isEditorialDark
                  ? "newsletter-cta-card__btn inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#070A0F] hover:bg-[#34D399] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
                  : "newsletter-cta-card__btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 hover:opacity-95 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-levl-cyan)]"
              }
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Browse Outpace Aging</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby={headingId}
            className="space-y-3"
          >
            <div aria-hidden="true" style={HONEYPOT_CONTAINER_STYLE}>
              <label htmlFor={`${inputId}-company`}>Company website</label>
              <input
                id={`${inputId}-company`}
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                spellCheck={false}
                data-1p-ignore="true"
                data-lpignore="true"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={inputId}
                className={`block text-sm font-semibold ${
                  isEditorialLight
                    ? "text-[#141918]"
                    : isEditorialDark
                    ? "text-[#F3F5F7]"
                    : "text-white"
                }`}
              >
                Email address{" "}
                <span
                  className={
                    isEditorialLight
                      ? "text-[#047857]"
                      : isEditorialDark
                      ? "text-[#10B981]"
                      : "text-emerald-300"
                  }
                  aria-hidden="true"
                >
                  *
                </span>
              </label>
              <p
                id={hintId}
                className={`text-xs ${
                  isEditorialLight
                    ? "text-[#64706B]"
                    : isEditorialDark
                    ? "text-[#7D8A9C]"
                    : "text-white/60"
                }`}
              >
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
                className={
                  isEditorialLight
                    ? `newsletter-cta-card__input w-full rounded-lg border bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#141918] placeholder:text-[#64706B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
                        errorMessage
                          ? "border-[#B91C1C]"
                          : "border-[#94A19B] hover:border-[#64706B]"
                      }`
                    : isEditorialDark
                    ? `newsletter-cta-card__input w-full rounded-lg border bg-[#070A0F] px-3.5 py-2.5 text-sm text-[#F3F5F7] placeholder:text-[#7D8A9C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                        errorMessage
                          ? "border-rose-400"
                          : "border-white/[0.18] hover:border-white/[0.32]"
                      }`
                    : `newsletter-cta-card__input w-full rounded-xl border bg-slate-950/90 px-4 py-3 text-white placeholder:text-slate-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-levl-cyan)] ${
                        errorMessage
                          ? "border-rose-400"
                          : "border-white/20 hover:border-white/35"
                      }`
                }
              />
            </div>

            <div id={feedbackId} aria-live="polite" className="min-h-[1rem]">
              {errorMessage && (
                <p
                  className={`flex items-center gap-1.5 text-xs font-semibold ${
                    isEditorialLight ? "text-[#B91C1C]" : "text-rose-400"
                  }`}
                >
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
                className={
                  isEditorialLight
                    ? "newsletter-cta-card__btn flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#141918] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#232C2A] disabled:opacity-60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                    : isEditorialDark
                    ? "newsletter-cta-card__btn flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#070A0F] hover:bg-[#34D399] disabled:opacity-60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
                    : "newsletter-cta-card__btn flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/15 hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                }
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {status === "submitting" ? "Subscribing..." : "Subscribe Free"}
                </span>
              </button>

              <Link
                href="/newsletter/"
                className={
                  isEditorialLight
                    ? "newsletter-cta-card__btn inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#CBD3CD] bg-transparent px-4 py-2.5 text-sm font-medium text-[#141918] hover:bg-[#F0F2EE] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                    : isEditorialDark
                    ? "newsletter-cta-card__btn inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.16] bg-transparent px-4 py-2.5 text-sm font-medium text-[#F3F5F7] hover:bg-[#141B26] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
                    : "newsletter-cta-card__btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/30 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-levl-cyan)]"
                }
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
