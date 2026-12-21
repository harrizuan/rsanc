import type { Metadata } from "next";
import { FAQS } from "@/lib/faq";
import { SITE, whatsappLink } from "@/lib/site";
import { Breadcrumbs } from "../components/breadcrumbs";
import { FaqList } from "../components/faq-list";
import { WhatsAppIcon } from "../components/icons";

const title = "FAQ: Ordering, Delivery & Sizing";
const description =
  "How to order RSANC DEADZ on WhatsApp, how payment and delivery in Malaysia work, and which tee size to pick.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faq" },
  openGraph: { title, description, url: "/faq" },
  twitter: { title, description },
};

// Anchors used by footer links.
const ANCHORS: Record<number, string> = { 3: "delivery", 4: "sizing" };

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8">
      <Breadcrumbs items={[{ name: "FAQ", href: "/faq" }]} />
      <h1 className="mb-4 mt-8 font-display text-6xl uppercase leading-none md:text-8xl">FAQ</h1>
      <p className="mb-10 max-w-lg text-haze">Ordering, delivery and sizing. Anything else, ask us on WhatsApp.</p>
      <FaqList faqs={FAQS.map((f, i) => ({ ...f, id: ANCHORS[i] }))} />
      <a
        href={whatsappLink("Hey bro, I have a question about RSANC.")}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex h-14 items-center gap-3 bg-neon px-7 font-medium text-ink transition-colors hover:bg-bone"
      >
        <WhatsAppIcon /> Ask on WhatsApp ({SITE.whatsappDisplay})
      </a>
    </div>
  );
}
