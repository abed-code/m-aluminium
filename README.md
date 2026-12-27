# M-Aluminium website

Single-page site built with Next.js, Tailwind CSS and Motion.

    npm install
    npm run dev     # http://localhost:3000
    npm test
    npm run build

## Before launch

1. **Business details:** replace the placeholder phone and email in `config/site.ts`, then set `detailsVerified: true`. This also publishes the LocalBusiness data for search engines.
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

Hebrew is the default at `/`, with Arabic at `/ar` and English at `/en`. Change the order, the default or which ones are on with `locales` and `defaultLocale` in `config/site.ts`. The Hebrew and Arabic text is a draft and still needs a native speaker's review.

## Stock credits

Photos are from Unsplash (Unsplash License). The pool hall clip is Mixkit 4641 (Mixkit Stock Video Free License).
