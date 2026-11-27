# Shia Calendar Online

A public Next.js application for checking Hijri dates and important Shia Islamic events online.

[Live site](https://shia-calendar-online.vercel.app/) | [Repository](https://github.com/syed-neosoft-demos/shia-calendar-online)

## Features

- Monthly calendar with Gregorian dates and Hijri date labels.
- Shia Islamic events, martyrdoms, celebrations, and commemorations.
- Event details for important Ahlul Bayt occasions.
- English, Urdu, Hindi, Arabic, and Persian with a saved language preference.
- Full event translations, localized dates and numerals, and right-to-left layouts.
- Responsive interface built for desktop and mobile screens.
- SEO-ready metadata, canonical URL, sitemap, robots file, manifest, and social preview metadata.

## Tech Stack

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/guide/packages/lucide-react)
- [Vercel Analytics](https://vercel.com/analytics)

## Getting Started

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm test:i18n
```

## Project Structure

```text
app/
  components/      UI components for the calendar and events
  i18n/            Language context, formatting, and per-language JSON dictionaries
  utils/           Calendar helpers, event data, and shared types
  layout.tsx       Global metadata, structured data, analytics, and fonts
  page.tsx         Main calendar experience
  robots.ts        Search crawler rules
  sitemap.ts       XML sitemap route
public/
  calendar.gif     App icon
```

## Translations

Translation files live in `app/i18n/messages/{en,ur,hi,ar,fa}.json`. Each file contains UI text, Hijri month names, quotes, and all event titles and descriptions keyed by the stable event ID. When adding an event in `app/utils/events.ts`, add its title and description to every language file; `pnpm test:i18n` checks coverage and matching.

The header switcher saves the selection in the `calendar-language` cookie for one year. The server reads it to render the correct HTML `lang` and `dir` on reload. English and Hindi use LTR; Urdu, Arabic, and Persian use RTL. Gregorian headings remain Gregorian in every locale, and event matching always uses the original date keys. Responsive grids, reserved control space, and local script font fallbacks limit layout movement when switching languages.

## Author

Syed Hasnain Mehadi

- Live project: [shia-calendar-online.vercel.app](https://shia-calendar-online.vercel.app/)
- LinkedIn: [linkedin.com/in/syed-hasnain-mehadi](https://www.linkedin.com/in/syed-hasnain-mehadi)
