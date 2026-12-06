export type GalleryPhoto = { src: string; alt: string; caption: string };

// TODO: paste photo URLs (hotlinked from zips.com or hosted in /public/photos).
// Empty src renders a placeholder tile.
export const GALLERY: GalleryPhoto[] = [
  { src: "", alt: "AnyMount tube top winch on a trailer rail", caption: "Tube top on trailer rail" },
  { src: "", alt: "AnyMount stake pocket winch on a flatbed", caption: "Stake pocket on flatbed" },
  { src: "", alt: "AnyMount winch securing equipment", caption: "Securing equipment" },
  { src: "", alt: "AnyMount winch on a pickup", caption: "Pickup bed" },
  { src: "", alt: "AnyMount winch with 2 inch strap", caption: "2-inch strap" },
  { src: "", alt: "AnyMount winch on a utility trailer", caption: "Utility trailer" },
];
