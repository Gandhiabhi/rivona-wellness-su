export type GalleryCategory =
  | "All"
  | "Sanctuary Architecture"
  | "Therapy Suites"
  | "Lounge & Tea"
  | "Botanical Details";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Sanctuary Architecture",
  "Therapy Suites",
  "Lounge & Tea",
  "Botanical Details",
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  image: string;
  aspectClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "spa-hallway-sanctuary",
    title: "Spa Hallway Sanctuary",
    category: "Sanctuary Architecture",
    caption:
      "Quiet plaster corridors lit by indirect amber sconces and warm beeswax candle glow.",
    image: "/images/lobby-corridor.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "therapy-suite-hydro-bath",
    title: "Therapy Suite with Hydro Bath",
    category: "Therapy Suites",
    caption:
      "Private therapy suites equipped with soundproof acoustics, hydro bath tub, and dimmable lighting.",
    image: "/images/hydro-bath-suite.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "warm-wellness-lounge-interior",
    title: "Warm Wellness Lounge Interior",
    category: "Lounge & Tea",
    caption:
      "The peaceful transition space where guests pause before and after their therapy session.",
    image: "/images/lounge-moment.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "warm-modern-treatment-room",
    title: "Warm Modern Treatment Room",
    category: "Therapy Suites",
    caption:
      "Warmly lit modern therapy suite designed with plush linens and soothing ambient acoustics.",
    image: "/images/golden-glow-room.jpg",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "modern-minimalist-therapy-suite",
    title: "Modern Minimalist Therapy Suite",
    category: "Therapy Suites",
    caption:
      "Sophisticated minimalist treatment room designed with curated artwork and unhurried comfort.",
    image: "/images/sanctuary-suite.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "warmly-lit-red-arch-bar-interior",
    title: "Warmly Lit Red Arch Bar Interior",
    category: "Sanctuary Architecture",
    caption:
      "Dramatic architectural bar interior featuring warm terracotta arches and glowing ambient accents.",
    image: "/images/amber-bar.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "luxury-jacuzzi-hydrotherapy-suite",
    title: "Luxury Jacuzzi Hydrotherapy Suite",
    category: "Therapy Suites",
    caption:
      "Private Jacuzzi hydrotherapy suite designed for deep thermal muscle relaxation and rejuvenation.",
    image: "/images/jacuzzi-hydro-suite.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "airy-lounge-arched-windows",
    title: "Airy Lounge & Arched Windows",
    category: "Lounge & Tea",
    caption:
      "Luminous lounge flooded with soft natural light through grand arched glass windows.",
    image: "/images/lobby-arched.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "entry-corridor-grand-archways",
    title: "Entry Corridor & Grand Archways",
    category: "Sanctuary Architecture",
    caption:
      "The grand arrival lobby designed with natural lime plaster, stone, and warm ambient sconces.",
    image: "/images/reception-interior.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "grand-sanctuary-gallery",
    title: "Grand Sanctuary Gallery",
    category: "Sanctuary Architecture",
    caption:
      "Architectural gallery exhibition of quiet spa spaces and peaceful interior alcoves.",
    image: "/images/firelight-lounge.jpg",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "therapy-suite-massage-sanctuary",
    title: "Therapy Suite & Massage Sanctuary",
    category: "Therapy Suites",
    caption:
      "Pristine white linens, plush towels, and warm oil warmers prepared before each guest.",
    image: "/images/canopy-treatment-room.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "facial-care-skincare-suite",
    title: "Facial Care & Skincare Suite",
    category: "Botanical Details",
    caption:
      "Dedicated facial suite featuring mineral clays, organic elixirs, and steam rituals.",
    image: "/images/wellness-shelves.jpg",
    aspectClass: "aspect-[4/3]",
  },
];
