# M-Aluminium website

Single-page site built with Next.js, Tailwind CSS and Motion.

    npm install
    npm run dev     # http://localhost:3000
    npm test
    npm run build

## Where things are

| To change | Edit |
| --- | --- |
| WhatsApp, location, hours, Instagram | `config/site.ts` |
| Portfolio | `data/projects.ts` |
| Logo | `components/logo-paths.ts`, `public/logo.svg`, `public/logo-white.svg`, `app/icon.svg` |
| About photo | `assets/about.jpg` |
| Text | `content/en.ts`, `content/ar.ts`, `content/he.ts` |
| Colours and type | `app/globals.css` |

## Languages

Hebrew is the default at `/`, with Arabic at `/ar` and English at `/en`. Change the order, the default or which ones are on with `locales` and `defaultLocale` in `config/site.ts`. The Hebrew and Arabic text is a draft and still needs a native speaker's review.
