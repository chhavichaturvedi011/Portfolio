import { google } from "googleapis";

function envBool(name, fallback = false) {
  const value = process.env[name];
  if (value == null || value === "") return fallback;
  return String(value).toLowerCase() === "true";
}

function getRequiredEnv(name) {
  const value = String(process.env[name] || "").trim();
  if (!value) throw new Error(`${name} is required for Gmail API email delivery.`);
  return value;
}

function getOAuthClient() {
  const oauth2Client = new google.auth.OAuth2(
    getRequiredEnv("GOOGLE_CLIENT_ID"),
    getRequiredEnv("GOOGLE_CLIENT_SECRET"),
  );

  oauth2Client.setCredentials({
    refresh_token: getRequiredEnv("GOOGLE_REFRESH_TOKEN"),
  });

  return oauth2Client;
}

const esc = (v = "") =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

function row(label, value) {
  if (!value) return "";
  return `<tr><td style="padding:10px 0;color:#8d8d8d;width:150px;font-size:13px">${esc(label)}</td><td style="padding:10px 0;color:#171717;font-size:14px;font-weight:600">${esc(value)}</td></tr>`;
}

function encodeBase64Url(value) {
  return Buffer.from(value)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function sendGmail({ to, subject, html, replyTo }) {
  const from = getRequiredEnv("GMAIL_USER");
  const oauth2Client = getOAuthClient();
  const gmail = google.gmail({ version: "v1", auth: oauth2Client });

  const headers = [
    `From: Chhavi Portfolio <${from}>`,
    `To: ${to}`,
    `Reply-To: ${replyTo || from}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: 8bit",
    "",
    html,
  ].join("\r\n");

  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: { raw: encodeBase64Url(headers) },
  });

  return response.data;
}

export async function verifyMailer() {
  const oauth2Client = getOAuthClient();
  const gmail = google.gmail({ version: "v1", auth: oauth2Client });
  await gmail.users.getProfile({ userId: "me" });
  return true;
}

export async function sendEnquiryMail(enquiry) {
  const owner = process.env.OWNER_EMAIL || getRequiredEnv("GMAIL_USER");

  await sendGmail({
    to: owner,
    replyTo: enquiry.email,
    subject: `New Work Enquiry - ${enquiry.name}${enquiry.projectType ? ` | ${enquiry.projectType}` : ""}`,
    html: `
      <div style="background:#f4f0e7;padding:32px;font-family:Arial,sans-serif;color:#171717">
        <div style="max-width:680px;margin:auto;background:#fff;border-radius:18px;overflow:hidden;border:1px solid #eadfcd">
          <div style="background:#111;padding:26px 30px">
            <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#f5a000;font-weight:700">Portfolio Enquiry</div>
            <h1 style="margin:8px 0 0;color:#fff;font-size:26px">Someone wants to work with you.</h1>
          </div>
          <div style="padding:28px 30px">
            <p style="margin:0 0 20px;color:#5e5e5e;line-height:1.6">A client submitted a project enquiry from your portfolio. You can reply directly to this email to contact them.</p>
            <table style="width:100%;border-collapse:collapse;border-top:1px solid #eee;border-bottom:1px solid #eee">
              ${row("Name", enquiry.name)}
              ${row("Email", enquiry.email)}
              ${row("Phone", enquiry.phone)}
              ${row("Project type", enquiry.projectType)}
              ${row("Timeline", enquiry.timeline)}
            </table>
            <div style="margin-top:24px">
              <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.5px;color:#9a6200;font-weight:700">Project details</div>
              <div style="margin-top:8px;background:#faf7f1;border-left:4px solid #f5a000;padding:16px;border-radius:8px;white-space:pre-wrap;line-height:1.7">${esc(enquiry.message)}</div>
            </div>
            <div style="margin-top:24px;padding:14px 16px;background:#111;color:#fff;border-radius:10px;font-size:13px">
              Reply to this email: <strong style="color:#f5a000">${esc(enquiry.email)}</strong>
            </div>
          </div>
        </div>
      </div>`,
  });

  if (envBool("SEND_CLIENT_CONFIRMATION", true)) {
    try {
      await sendGmail({
        to: enquiry.email,
        replyTo: owner,
        subject: "I received your project enquiry",
        html: `
          <div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;padding:24px;color:#171717">
            <h2 style="margin-bottom:10px">Thanks, ${esc(enquiry.name)}!</h2>
            <p style="line-height:1.7;color:#555">I received your project enquiry and will review the details. I will get back to you using the email address or phone number you shared.</p>
            <p style="margin-top:24px">- Chhavi Chaturvedi</p>
          </div>`,
      });
    } catch (error) {
      console.warn("Client confirmation email failed:", error.message);
    }
  }
}

export async function sendVisitAlert(visit) {
  if (!envBool("EMAIL_ON_EVERY_VISIT", false)) return;

  const owner = process.env.OWNER_EMAIL || getRequiredEnv("GMAIL_USER");
  await sendGmail({
    to: owner,
    subject: `New Portfolio Visit - ${visit.device}`,
    html: `<div style="font-family:Arial,sans-serif"><h2>New portfolio visit</h2><p><b>Device:</b> ${esc(visit.device)}</p><p><b>Referrer:</b> ${esc(visit.referrer)}</p><p><b>Page:</b> ${esc(visit.page)}</p><p style="color:#777">Visitor email is not available unless the visitor voluntarily submits it.</p></div>`,
  });
}

export async function sendQuickLeadMail(lead) {
  const owner = process.env.OWNER_EMAIL || getRequiredEnv("GMAIL_USER");
  const sourceLabel =
    lead.source === "project-cta"
      ? "Project section CTA"
      : lead.source === "popup"
        ? "Portfolio popup"
        : "Portfolio";

  await sendGmail({
    to: owner,
    replyTo: lead.email,
    subject: `New Portfolio Lead - ${lead.email}`,
    html: `
      <div style="background:#f4f0e7;padding:32px;font-family:Arial,sans-serif;color:#171717">
        <div style="max-width:650px;margin:auto;background:#fff;border-radius:18px;overflow:hidden;border:1px solid #eadfcd">
          <div style="background:#111;padding:26px 30px">
            <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#f5a000;font-weight:700">Portfolio Lead</div>
            <h1 style="margin:8px 0 0;color:#fff;font-size:25px">A visitor wants to connect with you.</h1>
          </div>
          <div style="padding:28px 30px">
            <p style="margin:0 0 20px;color:#5e5e5e;line-height:1.7">Someone voluntarily shared their email address from your portfolio. You can reply directly to this email and start a conversation.</p>
            <table style="width:100%;border-collapse:collapse;border-top:1px solid #eee;border-bottom:1px solid #eee">
              ${row("Visitor email", lead.email)}
              ${row("Captured from", sourceLabel)}
              ${row("Page", lead.page || "/")}
              ${row("Referrer", lead.referrer || "direct")}
            </table>
            <div style="margin-top:24px;padding:14px 16px;background:#111;color:#fff;border-radius:10px;font-size:13px">
              Reply to this email: <strong style="color:#f5a000">${esc(lead.email)}</strong>
            </div>
          </div>
        </div>
      </div>`,
  });
}
