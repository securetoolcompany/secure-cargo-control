import { NextResponse } from "next/server";
import { verifyWebhook } from "@/lib/stripe";

export async function POST(req: Request) {
  const raw = await req.text();
  const event = verifyWebhook(raw, req.headers.get("stripe-signature"));

  switch (event.type) {
    case "payment_intent.succeeded":
      // TODO: mark order paid, send receipt, fulfill
      break;
    case "payment_intent.payment_failed":
      // TODO: log / notify
      break;
    default:
      break;
  }
  return NextResponse.json({ received: true, stub: true });
}
