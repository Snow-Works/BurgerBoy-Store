# Burger Boy

Landing page for Burger Boy, an online burger brand. Built with Next.js (App Router), TypeScript, plain CSS Modules and Motion. It will grow into a full online burger store.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Other commands: `npm run build` (production build), `npm start` (run the build), `npm run lint`, `npx tsc --noEmit` (type check).

## Where to edit things

| What | File |
| --- | --- |
| Address, phone, hours, socials, About text, stats, Club text | `src/data/siteConfig.ts` |
| The four hero burgers (names, prices, images, colors) | `src/data/burgers.ts` |
| Menu categories | `src/data/categories.ts` |
| Navbar links | `src/data/navLinks.ts` |
| Menu background decorations | `src/data/decorations.ts` |
| Colors, spacing, fonts sizes (design tokens) | `src/app/globals.css` |
| Fonts | `src/lib/fonts.ts` |

## Images

Put images in `public/images/` (`burgers/`, `categories/`, `decorations/`, plus `og.jpg` for social previews). File names are case-sensitive on the live server, so match the names in the data files exactly.

## Deploying

The site deploys on Vercel from the `main` branch. Optional environment variable: `NEXT_PUBLIC_SITE_URL` (your custom domain, for example `https://burgerboy.com`).

## Before launch

- Replace the Figma template photos with Burger Boy's own photos
- Replace the placeholder address, phone, email, hours, socials and stats
- Replace the Launch Offer image (it still carries template artwork)
- Add real details to the structured data in `src/components/seo/RestaurantJsonLd.tsx`