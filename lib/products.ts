export type Product = {
  id: string;
  sku: string;
  upc: string;
  name: string;
  mount: string;
  description: string;
  priceCents: number;
  image: string;
  weight: string;
  dimensions: string;
  wll: string;
};

const ZIPS = "https://img.zips.com/i/public/";
export const IMG_STAKE_POCKET = `${ZIPS}1568773_anymount-swivel-winch_900.jpeg`;
export const IMG_STAKE_POCKET_2 = `${ZIPS}1568774_anymount-swivel-winch_900.jpeg`;
export const IMG_TUBE_TOP = `${ZIPS}1568775_anymount-swivel-winch_900.jpeg`;
export const IMG_TUBE_TOP_2 = `${ZIPS}1568777_anymount-swivel-winch_900.jpeg`;

export const PRODUCTS: Product[] = [
  {
    id: "anymount-winch-tube-top",
    sku: "AM-TUB-W",
    upc: "00850002622461",
    name: "AnyMount Tube Top Winch",
    mount: "Tube Top",
    description: "Clamps onto round or square steel tube rail. Hand tighten, no tools, no welding.",
    priceCents: 3499,
    image: IMG_TUBE_TOP,
    weight: "6.11 lbs",
    dimensions: '9" x 3" x 2.5"',
    wll: "5,000 lbs",
  },
  {
    id: "anymount-winch-stake-pocket",
    sku: "AM-STAK-W",
    upc: "00850002622485",
    name: "AnyMount Stake Pocket Winch",
    mount: "Stake Pocket",
    description: "Drops into a stake pocket for a strap winch anywhere along the deck.",
    priceCents: 3499,
    image: IMG_STAKE_POCKET,
    weight: "6.06 lbs",
    dimensions: '10" x 3" x 1.5"',
    wll: "5,000 lbs",
  },
];

export const money = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
