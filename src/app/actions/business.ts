"use server";

import { Resend } from "resend";

export interface BusinessInquiryPayload {
  fullName: string;
  email: string;
  companyName: string;
  segment: string;
  audienceSize: string;
  inquiryType: string;
  notes: string;
  programSnapshot?: string;
  websiteHoneypot?: string;
}

export async function sendBusinessInquiry(payload: BusinessInquiryPayload) {
  try {
    // Honeypot spam trap — silently accept without emailing if filled by bots
    if (payload.websiteHoneypot && payload.websiteHoneypot.trim().length > 0) {
      return {
        success: true,
        message: "Thank you—your inquiry has been received.",
      };
    }

    const fullName = (payload.fullName || "").trim();
    const email = (payload.email || "").trim();
    const companyName = (payload.companyName || "").trim();

    if (!fullName || !email || !email.includes("@")) {
      return {
        success: false,
        error: "Please enter your name and a valid work email address.",
      };
    }

    const resendApiKey = (process.env.RESEND_API_KEY || "").trim();
    if (!resendApiKey) {
      console.warn(
        "[LEVL Business Inquiry] RESEND_API_KEY missing; logging inquiry in development mode:",
        { fullName, email, companyName, segment: payload.segment }
      );
      return {
        success: true,
        simulated: true,
        message:
          "Request captured! To reach our partnerships team directly, you can also email Kylen@LEVLHealth.com.",
      };
    }

    const resend = new Resend(resendApiKey);
    const { data, error } = await resend.emails.send({
      from: "LEVL for Business <onboarding@resend.dev>",
      to: ["kylen.mcclintock@gmail.com"],
      subject: `[LEVL Business] ${payload.inquiryType || "Partnership"} — ${companyName || fullName} (${payload.segment})`,
      replyTo: email,
      text: [
        "New LEVL for Business Inquiry",
        "==============================",
        `Inquiry Type: ${payload.inquiryType || "Demo / Founding Partner"}`,
        `Segment: ${payload.segment || "General"}`,
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Company / Brand: ${companyName || "Not provided"}`,
        `Audience / Client Scale: ${payload.audienceSize || "Not provided"}`,
        "",
        "Notes:",
        payload.notes || "(none)",
        "",
        payload.programSnapshot
          ? `Attached Build-Your-Program Config:\n${payload.programSnapshot}`
          : "",
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      return {
        success: false,
        error:
          "We could not route the email automatically. Please email Kylen@LEVLHealth.com directly.",
      };
    }

    return {
      success: true,
      data,
      message:
        "Received! Our partnerships team will follow up within 24 hours with a tailored walkthrough.",
    };
  } catch (err) {
    console.error("Failed to submit business inquiry:", err);
    return {
      success: false,
      error:
        "Something went wrong submitting your request. You can also email Kylen@LEVLHealth.com directly.",
    };
  }
}
