import { Resend } from "resend";
import { env } from "@/config/env";

const resend = new Resend(env.RESEND_API_KEY);

export async function sendOtpEmail(toEmail: string, code: string) {
  await resend.emails.send({
    // Resend's sandbox sender — works without a verified domain,
    // but only delivers to the email you signed up to Resend with.
    from: "ChatApp <onboarding@resend.dev>",
    to: toEmail,
    subject: "Your ChatApp verification code",
    html: `
      <div style="font-family: sans-serif; padding: 24px;">
        <h2>Your verification code</h2>
        <p style="font-size: 32px; font-weight: bold; letter-spacing: 4px;">${code}</p>
        <p>This code expires in 10 minutes. If you didn't request this, you can ignore this email.</p>
      </div>
    `,
  });
}