# LilPal website

Landing page for LilPal, a native macOS desktop companion.

This project is separate from the Swift app in `../LilPal`. Original application assets were copied into `public/` and were not modified.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Checkout

Purchase buttons start a Stripe Checkout session for the $4.99 one-time LilPal purchase.

1. Copy `.env.example` to `.env.local`.
2. Add `STRIPE_SECRET_KEY` from the Stripe Dashboard. Use a test key while developing.
3. Optionally set `STRIPE_PRICE_ID` if you created a Price in Stripe. Otherwise Checkout charges $4.99 USD.
4. Restart `npm run dev`.
5. For local webhooks, run:

```bash
stripe listen --forward-to 127.0.0.1:3000/api/webhooks/stripe
```

Then put the printed webhook signing secret in `STRIPE_WEBHOOK_SECRET`.

Successful payments return to `/success`. Canceled checkouts return to `/cancel`.
