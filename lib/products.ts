export type Product = {
  id: string;
  name: string;
  mount: string;
  description: string;
  priceCents: number;
  image: string; // hotlinked from img.zips.com
};

const ZIPS = "https://img.zips.com/i/public/";
export const IMG_STAKE_POCKET = `${ZIPS}1568773_anymount-swivel-winch_900.jpeg`;
export const IMG_STAKE_POCKET_2 = `${ZIPS}1568774_anymount-swivel-winch_900.jpeg`;
export const IMG_TUBE_TOP = `${ZIPS}1568775_anymount-swivel-winch_900.jpeg`;
export const IMG_TUBE_TOP_2 = `${ZIPS}1568777_anymount-swivel-winch_900.jpeg`;

export const PRODUCTS: Product[] = [
  {
    id: "anymount-winch-tube-top",
    name: "AnyMount Tube Top Winch",
    mount: "Tube Top",
    description: "Clamps onto round or square steel tube rail. Hand tighten, no tools, no welding.",
    priceCents: 3499,
    image: IMG_TUBE_TOP,
  },
  {
    id: "anymount-winch-stake-pocket",
    name: "AnyMount Stake Pocket Winch",
    mount: "Stake Pocket",
    description: "Drops into a stake pocket for a strap winch anywhere along the deck.",
    priceCents: 3499,
    image: IMG_STAKE_POCKET,
  },
];

export const money = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
