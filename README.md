# Ashtanga Yoga Bali Research Center

One-page redesign of [ashtangayogabali.com](https://www.ashtangayogabali.com) in Next.js 16 (App Router, Cache Components), TypeScript and Tailwind CSS v4: a bento-grid layout in the original brand colours, set entirely in Alegreya (the open typeface closest to the logo). Each section fits one screen on desktop; on phones the tiles stack. The application form is the only server code.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Application form

The application form (`#apply`) posts to a Server Action (`src/components/apply/actions.ts`). The action validates with zod and emails the application through [Resend](https://resend.com). Set these variables in `.env.local`, or in your hosting environment:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `APPLICATION_FROM` | Sender on a domain verified in Resend, e.g. `AYBRC Website <applications@ashtangayogabali.com>` |
| `APPLICATION_TO` | Recipient, default `info@ashtangayogabali.com` |

If these are missing, the form asks applicants to email info@ directly. The reply-to address is the applicant's email. Spam is filtered with a honeypot field and a minimum fill time.

## Content

All copy comes from the original WordPress site and lives in `src/content/`; the short one-page lines are in `src/content/highlights.ts`. Sections are in `src/components/sections/`. Original photography is in `src/assets/wp/`, kept in its WordPress upload paths.

- `scripts/extract-wp.mjs` re-reads the live site into `.content-raw/` (gitignored) and downloads the images.
- `scripts/build-content.mjs` regenerates `src/content/generated/`: the gallery, testimonials and Google reviews.

Every former URL redirects to the section that carries its content (see `next.config.ts`).

## Checks

```bash
node scripts/sections.mjs http://localhost:3000 ./out        # each section fits the screen, nothing clipped
node scripts/verify.mjs http://localhost:3000 ./verify-out   # screenshots, overflow, console, links
node scripts/interactions.mjs <base-with-mail-mock> <base-without-mail> <mock-port>
```

To test delivery, run the mock-mail server with `RESEND_BASE_URL=http://localhost:<mock-port>`, `RESEND_API_KEY=re_test` and `APPLICATION_FROM` set. `interactions.mjs` hosts the mock on `<mock-port>`.
