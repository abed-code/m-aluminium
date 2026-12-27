# M-Aluminium website

Single-page site built with Next.js, Tailwind CSS and Motion.

    npm install
    npm run dev     # http://localhost:3000
    npm test
    npm run build

## Before launch

1. **Business details:** replace the placeholders in `config/site.ts`, then set `detailsVerified: true`. This also publishes the LocalBusiness data for search engines.
2. **Photos:** everything in `assets/` and `public/videos` is stock. Replace the portfolio in `data/projects.ts` and the service photos in `data/services.ts`.
3. **Quote form:** set the variables in `.env.example` in Vercel. Until then the form tells visitors the request wasn't sent and offers WhatsApp instead.
4. **Logo:** `components/logo.tsx` and `app/icon.svg` hold a placeholder mark.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, address, social links, hero video | `config/site.ts` |
| Portfolio | `data/projects.ts` |
| Text | `content/en.ts`, `content/ar.ts`, `content/he.ts` |
| Colours and type | `app/globals.css` |

## Languages

Arabic and Hebrew are translated in draft but switched off. Once a native speaker has approved the text, add `"ar"` and `"he"` to `locales` in `config/site.ts`. They appear at `/ar` and `/he` with a language switcher.

## Stock credits

Photos are from Unsplash (Unsplash License). The pool hall clip is Mixkit 4641 (Mixkit Stock Video Free License).
