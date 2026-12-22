import type { Faq } from "@/lib/faq";
import { JsonLd } from "./json-ld";
import { PlusIcon } from "./icons";

/** Accordion built on <details>, so answers stay in the HTML for search engines. */
export function FaqList({ faqs, withSchema = true }: { faqs: (Faq & { id?: string })[]; withSchema?: boolean }) {
  return (
    <>
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
      <div className="border-t border-line">
        {faqs.map((f) => (
          <details key={f.q} id={f.id} className="group scroll-mt-28 border-b border-line">
            <summary className="flex items-center justify-between gap-6 py-5 font-display text-2xl uppercase tracking-wide transition-colors hover:text-neon md:text-3xl">
              {f.q}
              <PlusIcon className="size-5 shrink-0 text-neon transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-2xl pb-6 leading-relaxed text-haze">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
