import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "../components/breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How RSANC DEADZ handles your information when you browse the site and order on WhatsApp.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8">
      <Breadcrumbs items={[{ name: "Privacy", href: "/privacy" }]} />
      <h1 className="mb-8 mt-8 font-display text-6xl uppercase leading-none md:text-7xl">Privacy</h1>
      <div className="space-y-8 leading-relaxed text-haze">
        <section>
          <h2 className="mb-2 text-lg font-medium text-bone">On this website</h2>
          <p>
            This site has no accounts, forms or checkout. We don&apos;t ask for your name, email or payment details here.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-medium text-bone">When you order on WhatsApp</h2>
          <p>
            Your order happens in a WhatsApp chat with us. We use the details you send, such as your name, phone number
            and delivery address, only to confirm and deliver your order. WhatsApp&apos;s own privacy policy covers the
            app itself.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-medium text-bone">Questions</h2>
          <p>
            Message us on WhatsApp at {SITE.whatsappDisplay} to ask what we hold about you or to have it deleted.
          </p>
        </section>
      </div>
    </div>
  );
}
