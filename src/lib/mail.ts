import nodemailer from "nodemailer";

function getTransport() {
  const host = process.env.BREVO_SMTP_HOST ?? "smtp-relay.brevo.com";
  const port = Number(process.env.BREVO_SMTP_PORT ?? 587);
  const user = process.env.BREVO_SMTP_USER;
  const pass = process.env.BREVO_SMTP_KEY ?? process.env.BREVO_API_KEY;
  if (!user || !pass) {
    console.warn("[mail] Brevo SMTP not configured; emails are logged only in development.");
    return null;
  }
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

const from = () =>
  process.env.EMAIL_FROM ?? process.env.BREVO_FROM ?? "Sports Coach <noreply@localhost>";

export async function sendVerificationEmail(to: string, verifyUrl: string) {
  const subject = "E-Mail bestätigen — Sports Coach";
  const html = `
    <p>Hallo,</p>
    <p>bitte bestätige deine E-Mail-Adresse:</p>
    <p><a href="${verifyUrl}">${verifyUrl}</a></p>
    <p>Der Link ist 24 Stunden gültig.</p>
  `;
  await sendMail({ to, subject, html });
}

export async function sendPasswordResetEmail(to: string, resetUrl: string) {
  const subject = "Passwort zurücksetzen — Sports Coach";
  const html = `
    <p>Hallo,</p>
    <p>du hast ein neues Passwort angefordert. Setze es hier zurück:</p>
    <p><a href="${resetUrl}">${resetUrl}</a></p>
    <p>Der Link ist 1 Stunde gültig. Wenn du das nicht warst, ignoriere diese E-Mail.</p>
  `;
  await sendMail({ to, subject, html });
}

async function sendMail(opts: { to: string; subject: string; html: string }) {
  const transport = getTransport();
  if (!transport) {
    if (process.env.NODE_ENV === "development") {
      console.info("[mail][dev] Would send:", opts.subject, "to", opts.to);
    }
    return;
  }
  await transport.sendMail({
    from: from(),
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
  });
}
