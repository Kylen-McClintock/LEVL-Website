"use server";

import { Resend } from 'resend';

export async function sendPartnerEmail(formData: {
  name: string;
  email: string;
  role: string;
  message: string;
}) {
  try {
    const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
    
    if (!resendApiKey) {
      console.error("RESEND_API_KEY is not configured.");
      return { success: false, error: "Email service is temporarily unavailable. Please try again shortly." };
    }

    const resend = new Resend(resendApiKey);

    const { data, error } = await resend.emails.send({
      from: 'LEVL Platform <onboarding@resend.dev>', // Should be verified domain in production
      to: ['kylen.mcclintock@gmail.com'], // Sandbox requires sending to verified email

      subject: `Partner Inquiry: ${formData.role} - ${formData.name}`,
      text: `
New Partner Inquiry from LEVL Platform

Name: ${formData.name}
Email: ${formData.email}
Role: ${formData.role}

Message:
${formData.message}
      `,
      replyTo: formData.email,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { success: false, error: "Internal server error" };
  }
}
