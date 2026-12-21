/**
 * Questions shown on the home page and /faq, and published as FAQPage
 * structured data. Keep answers true to how the shop actually works.
 */
export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "How do I order?",
    a: "Open the piece you want, pick your size and tap “Order on WhatsApp”. A message with the item, colour and size is written for you. Send it and we reply to confirm stock, payment and delivery.",
  },
  {
    q: "How much does it cost?",
    a: "Every SS1 piece is RM 120. Delivery cost depends on where you are in Malaysia and is confirmed in the WhatsApp chat before you pay.",
  },
  {
    q: "How do I pay?",
    a: "Payment is arranged in the WhatsApp chat once your order is confirmed. Nothing is charged on this website.",
  },
  {
    q: "Do you deliver across Malaysia?",
    a: "Tell us your area in the chat and we'll confirm delivery options and timing for your address.",
  },
  {
    q: "Which tee size should I get?",
    a: "The SS1 tee is cut oversized with dropped shoulders. Take your usual size for a loose fit, or size down for a closer one. If you're unsure, send your height and usual size on WhatsApp and we'll help.",
  },
  {
    q: "Does the trucker cap fit everyone?",
    a: "The cap is one size with an adjustable snapback, so it fits most heads.",
  },
];
