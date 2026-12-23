import Link from "next/link";
import { Vinyl } from "./components/record";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-start px-5 py-24 md:px-8">
      <div aria-hidden="true" className="flex items-center font-display text-[clamp(7rem,26vw,20rem)] leading-none">
        4
        <Vinyl platter="any" label="#ff3fd2" className="mx-[0.05em] w-[0.86em]" />4
      </div>
      <h1 className="mt-6 font-display text-5xl uppercase md:text-7xl">
        This one skipped
      </h1>
      <p className="mt-4 max-w-md text-haze">The link may be old or mistyped. The drop is still live.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/shop" className="inline-flex h-14 items-center bg-neon px-8 font-display text-xl uppercase tracking-wider text-ink hover:bg-bone">
          Shop the SS1 drop
        </Link>
        <Link href="/" className="inline-flex h-14 items-center border-2 border-bone px-8 font-display text-xl uppercase tracking-wider hover:border-neon hover:text-neon">
          Go home
        </Link>
      </div>
    </div>
  );
}
