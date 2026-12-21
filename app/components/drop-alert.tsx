import { SITE, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "./icons";

/**
 * Drop alerts. There's no mailing list behind the site, so instead of a
 * form that goes nowhere, people join the list on WhatsApp or follow on IG.
 */
export function DropAlert() {
  return (
    <section aria-labelledby="drop-alert" className="grain relative overflow-hidden bg-stage">
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-8 md:py-20">
        <div className="max-w-xl">
          <h2 id="drop-alert" className="font-display text-5xl uppercase leading-[0.95] md:text-7xl">
            Catch the next drop
          </h2>
          <p className="mt-4 text-base leading-relaxed text-haze">
            Drops come in small runs. Get a message the day the next one lands.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink("Hey bro, add me to the RSANC drop list.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-3 bg-neon px-7 font-medium text-ink transition-colors hover:bg-bone"
          >
            <WhatsAppIcon /> Get drop alerts on WhatsApp
          </a>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-3 border border-bone/30 px-7 font-medium transition-colors hover:border-bone"
          >
            <InstagramIcon /> Follow {SITE.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
