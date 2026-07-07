"use server";

import { z } from "zod";
import { siteConfig } from "@/lib/data";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  company: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(20, "Tell us a bit more — at least 20 characters"),
});

export type ContactActionResult =
  | { ok: true }
  | { ok: false; error: string };

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendContactMessage(
  values: unknown
): Promise<ContactActionResult> {
  const parsed = contactSchema.safeParse(values);

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid form data.",
    };
  }

  const { name, email, company, budget, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Pezkovi Soft <onboarding@resend.dev>";

  // Without an API key (local development), log the submission instead of
  // failing so the form remains testable end-to-end.
  if (!apiKey) {
    console.log("[contact] RESEND_API_KEY not set — submission:", parsed.data);
    return { ok: true };
  }

  const html = `
    <h2>New inquiry from ${escapeHtml(name)}</h2>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ""}
    ${budget ? `<p><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ""}
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New project inquiry — ${name}${company ? ` (${company})` : ""}`,
        html,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      console.error("[contact] Resend error:", response.status, body);
      return {
        ok: false,
        error: "Something went wrong sending your message. Please try again.",
      };
    }

    return { ok: true };
  } catch (error) {
    console.error("[contact] Failed to send email:", error);
    return {
      ok: false,
      error: "Something went wrong sending your message. Please try again.",
    };
  }
}
