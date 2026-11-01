"use server";

import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";
import { allFields, type FormState } from "./fields";

const MIN_FILL_MS = 4000;

const schema = z.object(
  Object.fromEntries(
    allFields.map((f) => {
      if (f.kind === "radio" && f.options) {
        const choice = z.enum(f.options as [string, ...string[]], { error: "Please choose an option." });
        return [f.name, f.required ? choice : z.union([choice, z.literal("")]).optional().default("")];
      }
      const field = z.string().trim().max(f.kind === "textarea" ? 4000 : 300, "This answer is too long.");
      if (f.kind === "email") {
        return [f.name, field.min(1, "This field is required.").pipe(z.email("Please enter a valid email address."))];
      }
      return [f.name, f.required ? field.min(1, "This field is required.") : field.optional().default("")];
    }),
  ),
);

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitApplication(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = Object.fromEntries(allFields.map((f) => [f.name, String(formData.get(f.name) ?? "")]));

  // Spam guards replacing the original math question: a hidden honeypot field
  // and a minimum time between the form rendering and submission.
  const startedAt = Number(formData.get("startedAt"));
  if (formData.get("website") || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", message: "Your application could not be sent. Please try again.", values };
  }

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      fieldErrors[key] ??= issue.message;
    }
    return {
      status: "error",
      message: "Please check the highlighted answers below.",
      fieldErrors,
      values,
    };
  }

  const data = parsed.data as Record<string, string>;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.APPLICATION_TO || site.email;
  const from = process.env.APPLICATION_FROM;

  if (!apiKey || !from) {
    console.error("Application form: RESEND_API_KEY or APPLICATION_FROM is not configured.");
    return {
      status: "error",
      message: `We could not send your application right now. Please email it to ${site.email} instead.`,
      values,
    };
  }

  const rows = allFields.map((f) => ({ label: f.label, value: data[f.name] || "—" }));
  const text = rows.map((r) => `${r.label}\n${r.value}`).join("\n\n");
  const html = `<h2 style="font-family:Georgia,serif">New application from ${escapeHtml(data.name)}</h2><table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      (r) =>
        `<tr><td style="vertical-align:top;color:#555;border-bottom:1px solid #eee;width:40%">${escapeHtml(r.label)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(r.value)}</td></tr>`,
    )
    .join("")}</table>`;

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `Application: ${data.program} — ${data.name}`,
    text,
    html,
  });

  if (error) {
    console.error("Application form: Resend error", error);
    return {
      status: "error",
      message: `Something went wrong while sending. Please try again, or email ${site.email}.`,
      values,
    };
  }

  return { status: "success", name: data.name.split(" ")[0] };
}
