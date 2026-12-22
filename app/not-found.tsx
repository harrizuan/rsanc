import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-start px-5 py-24 md:px-8">
      <p aria-hidden="true" className="text-outline-neon font-display text-[clamp(6rem,22vw,16rem)] leading-none">
        404
      </p>
      <h1 className="mt-6 font-display text-5xl uppercase md:text-7xl">
        This page is <span className="font-scrawl normal-case text-neon">deadz</span>
      </h1>
      <p className="mt-4 max-w-md text-haze">The link may be old or mistyped. The drop is still live.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/shop" className="inline-flex h-14 items-center bg-neon px-8 font-medium text-ink hover:bg-bone">
          Shop the SS1 drop
        </Link>
        <Link href="/" className="inline-flex h-14 items-center border border-bone/30 px-8 font-medium hover:border-bone">
          Go home
        </Link>
      </div>
    </div>
  );
}
