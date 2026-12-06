import { IMG_TUBE_TOP_2, IMG_STAKE_POCKET_2 } from "./products";

export type GalleryPhoto = { src: string; alt: string; caption: string };

// Empty src renders a placeholder tile. Add more in-use photos here.
export const GALLERY: GalleryPhoto[] = [
  { src: IMG_TUBE_TOP_2, alt: "AnyMount tube top winch installed", caption: "Tube top installed" },
  { src: IMG_STAKE_POCKET_2, alt: "AnyMount stake pocket winch installed", caption: "Stake pocket installed" },
  { src: "", alt: "AnyMount winch securing equipment", caption: "Securing equipment" },
  { src: "", alt: "AnyMount winch on a pickup", caption: "Pickup bed" },
];
