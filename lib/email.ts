import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const hasSmtpConfig = Boolean(smtpHost && smtpPort && smtpUser && smtpPass);

const transporter = hasSmtpConfig
  ? nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })
  : null;

/** Escapes visitor-supplied text so it shows as plain text inside the HTML email. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Collapses line breaks so a value used in an email header stays on one line. */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function sendSupportEmail(payload: {
  name: string;
  email: string;
  organization?: string;
  message: string;
  need: string;
  companyType?: string;
  country?: string;
}) {
  if (!hasSmtpConfig || !transporter) {
    throw new Error("SMTP configuration is missing. Set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS.");
  }

  const name = escapeHtml(payload.name);
  const email = escapeHtml(payload.email);
  const organization = escapeHtml(payload.organization || "(none)");
  const need = escapeHtml(payload.need);
  const companyType = escapeHtml(payload.companyType || "(not given)");
  const country = escapeHtml(payload.country || "(not given)");
  const message = escapeHtml(payload.message).replace(/\r?\n/g, "<br />");

  const html = `
    <div>
      <h2>New Contact Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Organization:</strong> ${organization}</p>
      <p><strong>Organization type:</strong> ${companyType}</p>
      <p><strong>Country:</strong> ${country}</p>
      <p><strong>Need:</strong> ${need}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    </div>
  `;

  await transporter.sendMail({
    // Must match the authenticated SMTP account or Gmail will flag/drop the message.
    from: `theCareLineMD Website <${smtpUser}>`,
    // Clicking "Reply" in the inbox will go straight to the visitor.
    replyTo: { name: oneLine(payload.name), address: payload.email },
    to: "thecarelinemd@gmail.com",
    subject: `New ${oneLine(payload.need)} request from ${oneLine(payload.name)}`,
    text: `Name: ${payload.name}\nEmail: ${payload.email}\nOrganization: ${payload.organization || "(none)"}\nOrganization type: ${payload.companyType || "(not given)"}\nCountry: ${payload.country || "(not given)"}\nNeed: ${payload.need}\nMessage:\n${payload.message}`,
    html,
  });
}
