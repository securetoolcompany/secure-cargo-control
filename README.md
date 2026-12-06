# Secure Cargo Control

One-page sales site with a shopping cart and custom checkout UI. Payments run through the Stripe API (currently stubs).

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Stripe stubs (TODO)

- `lib/stripe.ts` - Stripe client + `createPaymentIntent` stub
- `app/api/checkout/route.ts` - POST: validates cart server-side, returns stub clientSecret
- `app/api/webhooks/stripe/route.ts` - POST: webhook receiver stub

Prices live in `lib/products.ts`; the server must always re-price from there, never trust the client.
