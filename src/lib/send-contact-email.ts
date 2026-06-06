"use client";

import emailjs from "@emailjs/browser";

export type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

const SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_3ukofp8";
const TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "template_chvcc1n";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

function buildTemplateParams({ name, email, message }: ContactFormData) {
  const inboxEmail =
    process.env.NEXT_PUBLIC_CONTACT_INBOX_EMAIL ?? "dharshanaicity6@gmail.com";

  return {
    from_name: name,
    from_email: email,
    user_name: name,
    user_email: email,
    name,
    email,
    message,
    reply_to: email,
    to_email: inboxEmail,
    to_name: "Dharshana",
  };
}

function getEmailJsErrorMessage(error: unknown): string {
  if (error && typeof error === "object" && "text" in error) {
    return String((error as { text: string }).text);
  }
  if (error instanceof Error) return error.message;
  return "Failed to send message. Please try again.";
}

export async function sendContactEmail(data: ContactFormData) {
  if (!PUBLIC_KEY || PUBLIC_KEY.includes("your_public_key")) {
    throw new Error(
      "EmailJS Public Key is missing. Add NEXT_PUBLIC_EMAILJS_PUBLIC_KEY to .env.local (EmailJS Dashboard → Account → Public Key)."
    );
  }

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, buildTemplateParams(data), {
      publicKey: PUBLIC_KEY,
    });
  } catch (error) {
    throw new Error(getEmailJsErrorMessage(error));
  }
}
