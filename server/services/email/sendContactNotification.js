/* eslint-env node */
import { contactSubjectLabel } from "../contact/contactSubjectLabels.js";

function escapeText(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildEmailContent(data) {
  const subjectLabel = contactSubjectLabel(data.subject);
  const phoneLine = data.phone ? `Téléphone : ${data.phone}\n` : "";
  const text = [
    "Nouveau message depuis le formulaire de contact Alicia Coach",
    "",
    `Nom : ${data.lastname} ${data.firstname}`,
    `E-mail : ${data.email}`,
    phoneLine.trimEnd(),
    `Vous êtes : ${subjectLabel}`,
    `Langue : ${data.locale || "fr"}`,
    "",
    "Message :",
    data.message,
  ]
    .filter((line) => line !== "")
    .join("\n");

  const html = `
    <p>Nouveau message depuis le formulaire de contact <strong>Alicia Coach</strong>.</p>
    <ul>
      <li><strong>Nom :</strong> ${escapeText(data.lastname)} ${escapeText(data.firstname)}</li>
      <li><strong>E-mail :</strong> <a href="mailto:${escapeText(data.email)}">${escapeText(data.email)}</a></li>
      ${data.phone ? `<li><strong>Téléphone :</strong> ${escapeText(data.phone)}</li>` : ""}
      <li><strong>Vous êtes :</strong> ${escapeText(subjectLabel)}</li>
      <li><strong>Langue :</strong> ${escapeText(data.locale || "fr")}</li>
    </ul>
    <p><strong>Message :</strong></p>
    <p style="white-space:pre-wrap">${escapeText(data.message)}</p>
  `.trim();

  return {
    subject: `Contact Alicia Coach — ${data.firstname} ${data.lastname}`,
    text,
    html,
    replyTo: data.email,
  };
}

/** Expéditeur Resend : CONTACT_NOTIFY_FROM ou "Nom <email>" si CONTACT_NOTIFY_FROM_NAME est défini */
function resolveResendFrom() {
  const email = process.env.CONTACT_NOTIFY_FROM?.trim();
  if (!email) return null;

  const name = process.env.CONTACT_NOTIFY_FROM_NAME?.trim();
  if (!name) return email;

  return `${name} <${email}>`;
}

async function sendViaResend({ from, to, content }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, skipped: true, reason: "missing_resend_api_key" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: content.subject,
        text: content.text,
        html: content.html,
        reply_to: content.replyTo,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      return { ok: false, error: `resend_${res.status}: ${body.slice(0, 200)}` };
    }

    let resendId;
    try {
      const payload = await res.json();
      resendId = payload?.id;
    } catch {
      resendId = undefined;
    }

    return { ok: true, resendId };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, error: `resend_fetch: ${message}` };
  }
}

export async function sendContactNotification(data) {
  const to = process.env.CONTACT_NOTIFY_TO?.trim();
  if (!to) {
    return { ok: false, skipped: true, reason: "missing_contact_notify_to" };
  }

  const from = resolveResendFrom();
  if (!from) {
    return { ok: false, skipped: true, reason: "missing_contact_notify_from" };
  }

  const content = buildEmailContent(data);
  return sendViaResend({ from, to, content });
}