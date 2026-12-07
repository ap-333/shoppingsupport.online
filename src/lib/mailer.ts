/**
 * Mail delivery boundary. The forms call ONLY sendFormEmail().
 * Not configured => isMailConfigured() is false and the UI states submissions are unavailable.
 * To use a different provider (SendGrid, Postmark, SES API...), replace the body of sendFormEmail().
 */
export function isMailConfigured(): boolean {
  const e = process.env;
  return Boolean(e.SMTP_HOST && e.SMTP_PORT && e.SMTP_USER && e.SMTP_PASS && e.MAIL_FROM && e.MAIL_TO);
}

export async function sendFormEmail(opts: { subject: string; text: string; replyTo: string }): Promise<void> {
  if (!isMailConfigured()) throw new Error("MAIL_NOT_CONFIGURED");
  const nodemailer = await import("nodemailer");
  const port = Number(process.env.SMTP_PORT);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  await transport.sendMail({
    from: process.env.MAIL_FROM,
    to: process.env.MAIL_TO,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: opts.text,
  });
}
