export type Product = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
};

// TODO: replace placeholder products/prices
export const PRODUCTS: Product[] = [
  { id: "scc-starter", name: "Secure Cargo Control - Starter", description: "Placeholder starter package.", priceCents: 9900 },
  { id: "scc-pro", name: "Secure Cargo Control - Pro", description: "Placeholder pro package.", priceCents: 29900 },
  { id: "scc-fleet", name: "Secure Cargo Control - Fleet", description: "Placeholder fleet package.", priceCents: 99900 },
];

export const money = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
