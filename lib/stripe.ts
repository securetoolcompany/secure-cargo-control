// STUB: no Stripe SDK yet. When ready: npm i stripe, then replace the bodies below.

export type CartLine = { id: string; qty: number };

export type CheckoutCustomer = { name: string; email: string };

export async function createPaymentIntent(
  amountCents: number,
  customer: CheckoutCustomer,
  metadata: Record<string, string> = {}
): Promise<{ clientSecret: string; paymentIntentId: string }> {
  // TODO: const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  // TODO: return stripe.paymentIntents.create({ amount: amountCents, currency: 'usd', receipt_email: customer.email, metadata, automatic_payment_methods: { enabled: true } });
  void customer; void metadata;
  return { clientSecret: `stub_secret_${amountCents}`, paymentIntentId: `stub_pi_${Date.now()}` };
}

export function verifyWebhook(rawBody: string, signature: string | null): { type: string; data: unknown } {
  // TODO: stripe.webhooks.constructEvent(rawBody, signature!, process.env.STRIPE_WEBHOOK_SECRET!)
  void signature;
  return JSON.parse(rawBody || "{}");
}
