import { SITE, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Sticker } from "./zine";

/**
 * Drop alerts. There's no mailing list behind the site, so people join the
 * list on WhatsApp or follow on IG instead of filling a form that goes nowhere.
 */
export function DropAlert() {
  return (
    <section aria-labelledby="drop-alert" className="relative overflow-hidden bg-neon text-ink">
      <div className="relative mx-auto flex max-w-[90rem] flex-col gap-8 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
        <div className="relative max-w-2xl">
          <h2 id="drop-alert" className="font-display text-[clamp(3.5rem,9vw,8rem)] uppercase leading-[0.85]">
            Catch the next drop
          </h2>
          <p className="mt-4 max-w-md text-lg font-medium">Drops come in small runs. Get a message the day the next one lands.</p>
          <Sticker rotate={8} className="absolute -top-11 right-1 text-lg md:-right-16 md:-top-6 md:text-2xl">
            Don&apos;t sleep
          </Sticker>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink("Hey bro, add me to the RSANC drop list.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-16 items-center justify-center gap-3 bg-ink px-8 font-display text-xl uppercase tracking-wider text-bone shadow-[6px_6px_0_var(--color-bruise)] transition-transform hover:-translate-y-1 hover:rotate-1"
          >
            <WhatsAppIcon /> Drop alerts
          </a>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-16 items-center justify-center gap-3 border-2 border-ink px-8 font-display text-xl uppercase tracking-wider transition-colors hover:bg-ink hover:text-bone"
          >
            <InstagramIcon /> {SITE.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
