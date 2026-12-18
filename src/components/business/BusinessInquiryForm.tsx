"use client";

import React, { useId, useState } from "react";
import { sendBusinessInquiry } from "@/app/actions/business";
import { BUSINESS_SEGMENTS } from "@/data/business/segments";
import { WORLD_TOKENS, type VisualWorld } from "@/data/business/themes";
import { CheckCircle2, Loader2, ArrowRight, AlertCircle } from "lucide-react";

interface BusinessInquiryFormProps {
  world?: VisualWorld;
  glassSurface?: boolean;
  defaultSegment?: string;
  defaultInquiryType?: string;
  heading?: string;
  subheading?: string;
  programSnapshot?: string;
  compact?: boolean;
}

export function BusinessInquiryForm({
  world = "swiss",
  glassSurface = false,
  defaultSegment = "creators",
  defaultInquiryType = "Founding Partner Pilot",
  heading = "Launch your branded longevity program.",
  subheading = "Request a tailored 20-minute walkthrough or apply for one of our 10 Founding Design Partner slots.",
  programSnapshot,
  compact = false,
}: BusinessInquiryFormProps) {
  const formId = useId();
  const headingId = `${formId}-heading`;
  const tokens = WORLD_TOKENS[world];

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [segment, setSegment] = useState(defaultSegment);
  const [audienceSize, setAudienceSize] = useState("");
  const [inquiryType, setInquiryType] = useState(defaultInquiryType);
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const inputStyle: React.CSSProperties = {
    backgroundColor: tokens.pageBg,
    borderColor: tokens.hairlineStrong,
    color: tokens.fg,
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    setSubmitting(true);
    setResult({ status: "idle", message: "" });

    try {
      const res = await sendBusinessInquiry({
        fullName,
        email,
        companyName,
        segment,
        audienceSize,
        inquiryType,
        notes,
        programSnapshot,
        websiteHoneypot: honeypot,
      });

      if (res.success) {
        setResult({
          status: "success",
          message:
            res.message ||
            "Inquiry received. Our partnerships team will follow up within 24 hours.",
        });
        setFullName("");
        setEmail("");
        setCompanyName("");
        setAudienceSize("");
        setNotes("");
      } else {
        setResult({
          status: "error",
          message:
            res.error ||
            "Could not route automatically. Please email Kylen@LEVLHealth.com directly.",
        });
      }
    } catch {
      setResult({
        status: "error",
        message:
          "Network error submitting form. Please reach us directly at Kylen@LEVLHealth.com.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`rounded-[20px] ${
        glassSurface ? "platform-glass-dock" : "border shadow-[0_10px_28px_rgba(14,22,19,0.04)]"
      } ${compact ? "p-6" : "p-6 sm:p-9"}`}
      style={
        glassSurface
          ? undefined
          : {
              borderColor: tokens.hairline,
              backgroundColor: tokens.surfaceBg,
            }
      }
    >
      <div className="mb-8 space-y-2">
        <div
          className="text-[11px] font-mono uppercase tracking-[0.14em]"
          style={{ color: tokens.accent }}
        >
          Founding Partner Cohort · 10 Initial Design Partners
        </div>
        <h2
          id={headingId}
          className={`text-2xl sm:text-3xl ${tokens.displayFontClass}`}
          style={{ color: tokens.fg }}
        >
          {heading}
        </h2>
        <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: tokens.muted }}>
          {subheading}
        </p>
      </div>

      {result.status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="border p-8 text-center space-y-3"
          style={{ borderColor: tokens.accent, backgroundColor: tokens.accentSoft }}
        >
          <CheckCircle2
            className="w-8 h-8 mx-auto"
            style={{ color: tokens.accent }}
            aria-hidden="true"
          />
          <h3 className={`text-xl ${tokens.displayFontClass}`} style={{ color: tokens.fg }}>
            Inquiry Received
          </h3>
          <p className="text-sm max-w-md mx-auto" style={{ color: tokens.body }}>
            {result.message}
          </p>
          <button
            type="button"
            onClick={() => setResult({ status: "idle", message: "" })}
            className="text-xs font-mono uppercase tracking-wider underline underline-offset-4 cursor-pointer pt-2"
            style={{ color: tokens.fg }}
          >
            Submit another inquiry
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          aria-labelledby={headingId}
          className="space-y-5"
          noValidate
        >
          <div aria-hidden="true" className="visually-hidden">
            <label htmlFor={`${formId}-hp`}>Leave blank</label>
            <input
              id={`${formId}-hp`}
              name="websiteHoneypot"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`${formId}-name`}
                className="text-xs font-mono uppercase tracking-wider"
                style={{ color: tokens.muted }}
              >
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-name`}
                name="fullName"
                type="text"
                required
                autoComplete="name"
                enterKeyHint="next"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jordan Taylor"
                style={inputStyle}
                className="business-input min-h-[48px] w-full rounded-[12px] border px-3.5 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`${formId}-email`}
                className="text-xs font-mono uppercase tracking-wider"
                style={{ color: tokens.muted }}
              >
                Work email <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@yourbrand.com"
                style={inputStyle}
                className="business-input min-h-[48px] w-full rounded-[12px] border px-3.5 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`${formId}-company`}
                className="text-xs font-mono uppercase tracking-wider"
                style={{ color: tokens.muted }}
              >
                Business, Clinic, Studio or Creator Brand
              </label>
              <input
                id={`${formId}-company`}
                name="companyName"
                type="text"
                autoComplete="organization"
                enterKeyHint="next"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g., Aurelia Longevity or Solstice Spa"
                style={inputStyle}
                className="min-h-[48px] w-full rounded-[12px] border px-3.5 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`${formId}-segment`}
                className="text-xs font-mono uppercase tracking-wider"
                style={{ color: tokens.muted }}
              >
                Industry Segment
              </label>
              <select
                id={`${formId}-segment`}
                name="segment"
                value={segment}
                onChange={(e) => setSegment(e.target.value)}
                style={inputStyle}
                className="min-h-[48px] w-full rounded-[12px] border px-3.5 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1"
              >
                {BUSINESS_SEGMENTS.map((seg) => (
                  <option
                    key={seg.slug}
                    value={seg.slug}
                    style={{ backgroundColor: tokens.surfaceBg, color: tokens.fg }}
                  >
                    {seg.name}
                  </option>
                ))}
                <option
                  value="investor"
                  style={{ backgroundColor: tokens.surfaceBg, color: tokens.fg }}
                >
                  Investor / Strategic Partner
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`${formId}-scale`}
                className="text-xs font-mono uppercase tracking-wider"
                style={{ color: tokens.muted }}
              >
                Audience or Active Client Scale
              </label>
              <input
                id={`${formId}-scale`}
                name="audienceSize"
                type="text"
                enterKeyHint="next"
                value={audienceSize}
                onChange={(e) => setAudienceSize(e.target.value)}
                placeholder="e.g., 120K followers or 300 active members"
                style={inputStyle}
                className="min-h-[48px] w-full rounded-[12px] border px-3.5 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`${formId}-type`}
                className="text-xs font-mono uppercase tracking-wider"
                style={{ color: tokens.muted }}
              >
                Primary Interest
              </label>
              <select
                id={`${formId}-type`}
                name="inquiryType"
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                style={inputStyle}
                className="min-h-[48px] w-full rounded-[12px] border px-3.5 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1"
              >
                <option
                  value="Founding Partner Pilot"
                  style={{ backgroundColor: tokens.surfaceBg, color: tokens.fg }}
                >
                  Apply for Founding Partner Pilot (10 Slots)
                </option>
                <option
                  value="Branded Prototype Walkthrough"
                  style={{ backgroundColor: tokens.surfaceBg, color: tokens.fg }}
                >
                  Request a Tailored Branded Demo
                </option>
                <option
                  value="Headless LEVL API Sandbox"
                  style={{ backgroundColor: tokens.surfaceBg, color: tokens.fg }}
                >
                  Headless LEVL API / Applet SDK Access
                </option>
                <option
                  value="Investor / Strategic Discussion"
                  style={{ backgroundColor: tokens.surfaceBg, color: tokens.fg }}
                >
                  Investor / Strategic Discussion
                </option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={`${formId}-notes`}
              className="text-xs font-mono uppercase tracking-wider"
              style={{ color: tokens.muted }}
            >
              Program goals &amp; existing tools (optional)
            </label>
            <textarea
              id={`${formId}-notes`}
              name="notes"
              rows={compact ? 3 : 4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Protocols you recommend, current software (Mindbody, Zenoti, YouTube, EHR), target launch window..."
              style={inputStyle}
              className="w-full rounded-[12px] border px-3.5 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1 resize-y"
            />
          </div>

          {programSnapshot && (
            <div
              className="border-l-2 pl-4 py-2 text-xs"
              style={{
                borderColor: tokens.accent,
                backgroundColor: tokens.subtleBg,
                color: tokens.body,
              }}
            >
              Your custom <strong>Build Your Program</strong> specification will be attached automatically.
            </div>
          )}

          {result.status === "error" && (
            <div
              role="alert"
              aria-live="assertive"
              className="border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-500 flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{result.message}</span>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[48px] px-7 py-3 rounded-full text-sm font-semibold tracking-tight inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50 shadow-[0_10px_24px_rgba(14,22,19,0.16)]"
              style={{
                backgroundColor: tokens.primaryBtnBg,
                color: tokens.primaryBtnFg,
              }}
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Request Tailored Walkthrough</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>

            <p className="text-xs" style={{ color: tokens.muted }}>
              Direct contact:{" "}
              <a
                href="mailto:Kylen@LEVLHealth.com"
                className="underline underline-offset-4"
                style={{ color: tokens.fg }}
              >
                Kylen@LEVLHealth.com
              </a>
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
