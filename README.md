# Konstantin Stukov — Business Website

Professional business website for a UAE-based sole professional freelancer. Built for Stripe business verification and payment link support.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

```bash
npx vercel --yes
```

Or connect the GitHub repo via the [Vercel Dashboard](https://vercel.com/new).

### Custom Domain

1. Add your domain in Vercel Dashboard → Settings → Domains
2. Update `url` in `src/config/site.ts` with your domain
3. Redeploy

## Configuration

All business data lives in a single file: **`src/config/site.ts`**

Edit this file to update business name, address, email, services, and legal text references.

## Stripe Field Mapping

When setting up Stripe, use these values:

| Stripe Field | Value |
|---|---|
| Business website | `https://yourdomain.com` |
| Privacy policy URL | `https://yourdomain.com/privacy` |
| Terms of service URL | `https://yourdomain.com/terms` |
| Customer support URL | `https://yourdomain.com/contact` |
| Statement descriptor | `STUKOV` |
| Public business name | `Konstantin Stukov` |

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS v4
- Hosted on Vercel
