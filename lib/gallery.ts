export type GalleryPhoto = { src: string; alt: string; caption: string };

// Files live in /public (served from site root).
export const GALLERY: GalleryPhoto[] = [
  { src: "/winch-on-trailer-use.jpg", alt: "Stake pocket winch on a black utility trailer", caption: "Utility trailer" },
  { src: "/anymount-on-red-trailer-use.jpg", alt: "AnyMount winch on a red trailer", caption: "Red trailer" },
  { src: "/winch-on-flatbed.jpg", alt: "Winch and D-ring on a flatbed trailer", caption: "Flatbed trailer" },
  { src: "/winch-on-flatbed-work-truck-use.jpg", alt: "Winch on a flatbed work truck", caption: "Flatbed work truck" },
  { src: "/winch-on-work-truck-use.jpg", alt: "Winch on a work truck step", caption: "Work truck" },
  { src: "/winch-on-rack-use.jpg", alt: "Tube top winches on a truck rack", caption: "Truck rack" },
  { src: "/winch-on-feethold-use.jpg", alt: "Tube top winch on a pickup bumper", caption: "Pickup bumper" },
  { src: "/winch-on-work-bed-use.jpg", alt: "Winches on a work bed", caption: "Work bed" },
  { src: "/stake-pocket-winch-use.jpg", alt: "Stake pocket winch being installed", caption: "Stake pocket install" },
  { src: "/trucker-with-anywinch-use.jpg", alt: "Trucker with AnyMount winch on a flatbed", caption: "On the flatbed" },
  { src: "/anymount-on-display.jpg", alt: "AnyMount tube top winch on display at a trailer supply store", caption: "At the dealer" },
  { src: "/wich-on-display.jpg", alt: "AnyMount winch on a dealer display", caption: "Dealer display" },
];
