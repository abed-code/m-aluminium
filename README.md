# M-Aluminium website

Single-page site built with Next.js, Tailwind CSS and Motion.

    npm install
    npm run dev     # http://localhost:3000
    npm test
    npm run build

## Before launch

1. **Photos:** everything in `assets/` and `public/videos` is stock. Replace the portfolio in `data/projects.ts` and the service photos in `data/services.ts`.
2. **Quote form:** set the variables in `.env.example` in Vercel. Until then the form tells visitors the request wasn't sent and offers WhatsApp instead.

## Where things are

| To change | Edit |
| --- | --- |
| WhatsApp, location, hours, Instagram, hero video | `config/site.ts` |
| Portfolio | `data/projects.ts` |
| Logo | `components/logo-paths.ts`, `public/logo.svg`, `public/logo-white.svg`, `app/icon.svg` |
| Text | `content/en.ts`, `content/ar.ts`, `content/he.ts` |
| Colours and type | `app/globals.css` |

## Languages

Hebrew is the default at `/`, with Arabic at `/ar` and English at `/en`. Change the order, the default or which ones are on with `locales` and `defaultLocale` in `config/site.ts`. The Hebrew and Arabic text is a draft and still needs a native speaker's review.

## Stock credits

Photos are from Unsplash (Unsplash License). The pool hall clip is Mixkit 4641 (Mixkit Stock Video Free License).
