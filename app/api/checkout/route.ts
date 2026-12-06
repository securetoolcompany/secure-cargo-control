import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/products";
import { createPaymentIntent, type CartLine } from "@/lib/stripe";

export async function POST(req: Request) {
  const { items, customer } = (await req.json()) as {
    items: CartLine[];
    customer: { name: string; email: string };
  };

  if (!Array.isArray(items) || items.length === 0 || !customer?.email) {
    return NextResponse.json({ error: "Invalid cart or customer" }, { status: 400 });
  }

  let total = 0;
  for (const line of items) {
    const p = PRODUCTS.find((x) => x.id === line.id);
    if (!p || !Number.isInteger(line.qty) || line.qty < 1 || line.qty > 99) {
      return NextResponse.json({ error: `Bad item ${line.id}` }, { status: 400 });
    }
    total += p.priceCents * line.qty;
  }

  const intent = await createPaymentIntent(total, customer, { cart: JSON.stringify(items) });
  return NextResponse.json({ ...intent, amountCents: total, stub: true });
}
