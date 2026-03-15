# Nonprofit Website

A clean, eye-catching single-page site for a nonprofit (inspired by Love Does and Compassion). Built with Next.js 16, React 19, Tailwind CSS 4, and Framer Motion.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customizing content

Edit **[src/config/content.ts](src/config/content.ts)** to set:

- **site.name** – Nonprofit name (used in header, footer, metadata).
- **site.tagline** – Short tagline for the footer.
- **site.missionShort** – One-line mission in the hero.
- **donate.url** – Fallback link to an external donation page (e.g. GoFundMe, PayPal); shown on /donate when set.
- **donate.monthlyCta** – Short blurb above the donation form.
- **contact.email** – Contact email.
- **contact.phone** – Optional phone number (show/hide automatically).

## Donation system (Stripe)

The **Donate** page includes an on-site donation form. Users choose an amount and are sent to **Stripe Checkout** to complete payment.

1. Copy `.env.example` to `.env.local`.
2. Add your [Stripe secret key](https://dashboard.stripe.com/apikeys) as `STRIPE_SECRET_KEY`.
3. Use **test** keys (`sk_test_...`) for development; switch to **live** keys for production.
4. Payments appear in your [Stripe Dashboard](https://dashboard.stripe.com). Configure payout details there.

If `STRIPE_SECRET_KEY` is not set, the API returns a clear error and the form shows it; you can keep using **donate.url** as an external fallback.

Programs and mission copy live in the section components ([Mission](src/components/Mission.tsx), [Programs](src/components/Programs.tsx), [Story](src/components/Story.tsx)); update those when you have final copy.

## Build and deploy

```bash
npm run build
npm start
```

Deploy to **Vercel** or **Netlify** by connecting this repo; both support Next.js out of the box. For a static export (optional), add `output: 'export'` in `next.config.ts` and run `npm run build` (output in `out/`).

## Scope for client

See **[SCOPE_AND_COST_FOR_KAYLEE.md](SCOPE_AND_COST_FOR_KAYLEE.md)** for a draft scope and cost summary you can send to the client.
