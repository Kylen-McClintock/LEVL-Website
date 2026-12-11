'use server';

import { Resend } from 'resend';

const DEFAULT_AUDIENCE_ID = '442c6812-7d1d-44c2-866f-922b4d8f5349';

export async function subscribeUser(formData: FormData) {
    const email = formData.get('email') as string;

    if (!email) {
        return { success: false, message: 'Email is required' };
    }

    const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
    if (!resendApiKey) {
        console.error('RESEND_API_KEY is not configured');
        return { success: false, message: 'Email service is temporarily unavailable. Please try again shortly.' };
    }

    const audienceId = (process.env.RESEND_AUDIENCE_ID || DEFAULT_AUDIENCE_ID).trim();
    const resend = new Resend(resendApiKey);

    try {
        // 1. Add to Audience (Capture)
        await resend.contacts.create({
            email: email,
            unsubscribed: false,
            audienceId,
        });

        // 2. Send Notification to Kylen
        // NOTE: In Resend Sandbox mode, we can ONLY send to the account email (kylen.mcclintock@gmail.com)
        // Once you verify 'levlhealth.com' in Resend dashboard, you can change this back to 'kylen@levlhealth.com'
        // and also send confirmation emails to the users.
        await resend.emails.send({
            from: 'LEVL Early Access <onboarding@resend.dev>',
            to: 'kylen.mcclintock@gmail.com', // Must use verified sandbox email
            subject: 'New Early Access Request',
            text: `New signup: ${email} has joined the waiting list via the website.`,
        });
        return { success: true, message: 'Successfully subscribed!' };
    } catch (error) {
        console.error('Resend Error:', error);
        return { success: false, message: 'Failed to subscribe. Please try again.' };
    }
}
