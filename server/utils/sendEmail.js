import { Resend } from "resend";

export async function sendEmail({ subject, text, html, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.FROM_EMAIL;
  const to = process.env.TO_EMAIL;

  if (!apiKey || !from || !to) {
    throw new Error("Email is not configured");
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    subject,
    text,
    html,
    replyTo,
  });

  if (error) {
    throw new Error(error.message || "Failed to send email");
  }
}
