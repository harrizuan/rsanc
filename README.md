# RSANC DEADZ

Storefront for RSANC DEADZ, streetwear from Malaysia. Live at https://rsancdeadz.com.
Next.js (App Router), Tailwind CSS v4, fully static. Orders go through WhatsApp.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things live

| What | File |
|---|---|
| Brand settings: WhatsApp number, Instagram, domain, SEO keywords | `lib/site.ts` |
| Products and categories | `lib/catalog.ts` |
| FAQ questions (also published as FAQ rich results) | `lib/faq.ts` |
| Colours and fonts | `app/globals.css` (`@theme`) and `app/layout.tsx` |
| Product page template | `app/products/[handle]/` |

## Add a product

1. Put its photos (transparent PNG, square) in `public/images/`.
2. Add an entry to `PRODUCTS` in `lib/catalog.ts`.

It then shows up on the home page, its category page, `/shop`, the sitemap and gets its own
`/products/<handle>` page with Product structured data. Give the other colour of the same garment
the same `style` value and the colour switcher links them.

## SEO built in

- Per-page titles, descriptions and canonical URLs on `rsancdeadz.com`
- Open Graph and Twitter cards, plus a generated share image (`app/opengraph-image.tsx`)
- JSON-LD: ClothingStore, WebSite, Product with MYR offers, BreadcrumbList, CollectionPage, FAQPage
- `sitemap.xml` (with product images), `robots.txt`, web manifest

## Beats

Every product has its own beat, synthesised in the browser from the patterns in
`lib/beats.ts` (no audio files, no samples). `lib/deck.ts` is the turntable:
play, skip, scratch, drum pads, and the `--b` value that makes `data-beat`
elements hit on the kick or snare. A new product needs a beat under its handle
in `BEATS`, plus a `sleeve` and `vinyl` colour in `lib/catalog.ts`.
