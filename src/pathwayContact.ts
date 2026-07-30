/**
 * Contact configuration and message delivery.
 *
 * Delivery currently uses `mailto:` so the site works with no backend and no
 * paid service. The visitor's email app opens with everything pre-filled and
 * they press send.
 *
 * TO SWITCH TO A REAL FORM ENDPOINT (Formspree, Web3Forms, Netlify, etc.):
 * change `deliverContactMessage` below to POST to the endpoint and return
 * `{ kind: "sent" }`. Nothing else in the app needs to change — the form
 * component already handles a "sent" result.
 */

export const PATHWAY_CONTACT_EMAIL = "pathwayofsteps@gmail.com";
export const PATHWAY_INSTAGRAM = "https://instagram.com/pathwayofsteps";

export type ContactMessage = {
  name: string;
  email: string;
  phone: string;
  preferredContact: PreferredContact;
  topic: string;
  message: string;
};

export type PreferredContact = "email" | "phone" | "text";

export const preferredContactLabels: Record<PreferredContact, string> = {
  email: "Email",
  phone: "Phone call",
  text: "Text message",
};

export const contactTopics = [
  "Housing or shelter",
  "Mental health support",
  "College and scholarships",
  "Trade school or apprenticeship",
  "Military guidance",
  "Mentorship or general guidance",
  "Volunteering",
  "Partnership",
  "Donating",
  "Something else",
] as const;

/**
 * "handoff" means we opened the visitor's email app and cannot confirm it was
 * sent — the UI must tell them that honestly and offer a fallback.
 * "sent" means a server accepted the message.
 */
export type DeliveryResult = { kind: "handoff" } | { kind: "sent" };

export function formatContactMessage(message: ContactMessage) {
  const lines = [
    `Name: ${message.name}`,
    `Email: ${message.email}`,
    message.phone ? `Phone: ${message.phone}` : null,
    `Best way to reach me: ${preferredContactLabels[message.preferredContact]}`,
    message.topic ? `About: ${message.topic}` : null,
    "",
    message.message,
  ];

  return lines.filter((line) => line !== null).join("\n");
}

export function buildContactMailtoHref(message: ContactMessage) {
  const subject = message.topic
    ? `Pathway enquiry — ${message.topic}`
    : "Pathway enquiry";

  return `mailto:${PATHWAY_CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(formatContactMessage(message))}`;
}

export function deliverContactMessage(
  message: ContactMessage,
): Promise<DeliveryResult> {
  if (typeof window !== "undefined") {
    window.location.href = buildContactMailtoHref(message);
  }

  return Promise.resolve({ kind: "handoff" });
}
