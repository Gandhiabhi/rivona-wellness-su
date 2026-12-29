export const SITE_CONFIG = {
  brandName: "Rivona The House Of Wellness | Surat",
  shortName: "Rivona",
  tagline: "THE HOUSE OF WELLNESS",
  url: "https://rivonainternationalspa.com",
  phone: "090992 33442",
  phoneHref: "tel:+919099233442",
  email: "therivonaiternationalspa@gmail.com",
  emailHref: "mailto:therivonaiternationalspa@gmail.com",
  address:
    "Third Floor, Aakash Retail, Shop No 301, 302, NM Mavani Rd, Vesu, Surat, Gujarat 395007",
  shortAddress: "Vesu, Surat",
  hours: "Open daily Â· 11:00 AM â€“ 9:00 PM",
  hoursCompact: "11 AM â€” 09 PM",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Third+Floor+Aakash+Retail+Shop+No+301+302+NM+Mavani+Rd+Vesu+Surat+Gujarat+395007",
  logoPath: "/images/rivona-logo.png",
  social: {
    instagramHandle: "@rivona_international_spa",
    instagram:
      "https://www.instagram.com/rivona_international_spa?srtk=M2l0dnQ5YzBhano5&utm_source=qr",
    facebook: "https://www.facebook.com/share/1CrWfc4HwL/?mibextid=wwXIfr",
    youtube: "https://www.youtube.com/@TheBlissWellness",
  },
  gtmId: "GTM-TXBRLRCB",
} as const;

export const HERO_YOUTUBE_VIDEO_ID = "yDBW3uWHqEg";

export const HERO_FALLBACK_POSTER = "/images/lobby-corridor.jpg";

export interface HeroSlide {
  id: string;
  h1: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "spa-studio",
    h1: "SPA STUDIO",
    subtitle: "For those who love gentle care with natural ingredients only.",
  },
  {
    id: "grand-arrival",
    h1: "THE GRAND ARRIVAL",
    subtitle:
      "Rivona The House Of Wellness | Surat is a premium urban wellness destination that offers an elegant escape from everyday life through personalized therapies, luxurious surroundings, and exceptional service.",
  },
  {
    id: "rediscover-balance",
    h1: "REDISCOVER BALANCE",
    subtitle:
      "Personalised body, scalp, and skin rituals tailored to your week â€” designed to quiet the mind and restore energy.",
  },
];

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function pushGtmEvent(
  eventName: string,
  payload?: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...payload,
  });
}

export const DAY_SPA_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "DaySpa",
  name: SITE_CONFIG.brandName,
  url: SITE_CONFIG.url,
  image: `${SITE_CONFIG.url}/images/lobby-corridor.jpg`,
  logo: `${SITE_CONFIG.url}/images/rivona-logo.png`,
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  priceRange: "â‚¹â‚¹â‚¹",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "21:00",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Third Floor, Aakash Retail, Shop No 301, 302, NM Mavani Rd, Vesu",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    postalCode: "395007",
    addressCountry: "IN",
  },
  sameAs: [
    SITE_CONFIG.social.instagram,
    SITE_CONFIG.social.facebook,
    SITE_CONFIG.social.youtube,
  ],
};

export interface SpaceTile {
  id: string;
  title: string;
  alt: string;
  image: string;
  gridClass: string;
}

export const SPACE_TILES: SpaceTile[] = [
  {
    id: "spa-hallway-sanctuary",
    title: "Spa Hallway Sanctuary",
    alt: "Warm architectural spa hallway with ambient sconce lighting and archways at Rivona The House Of Wellness",
    image: "/images/lobby-corridor.jpg",
    gridClass: "md:col-span-7 md:row-span-2 aspect-[16/10] md:aspect-auto md:min-h-[420px]",
  },
  {
    id: "hydro-bath-suite",
    title: "Hydro Bath Suite",
    alt: "Private luxury therapy room equipped with a hydro bath tub at Rivona The House Of Wellness",
    image: "/images/hydro-bath-suite.jpg",
    gridClass: "md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[200px]",
  },
  {
    id: "warm-wellness-lounge",
    title: "Warm Wellness Lounge",
    alt: "Peaceful lounge interior designed with warm earth tones, soft plaster curves, and ambient lighting",
    image: "/images/lounge-moment.jpg",
    gridClass: "md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[200px]",
  },
  {
    id: "red-arch-bar-interior",
    title: "Red Arch Bar Interior",
    alt: "Dramatic architectural bar interior featuring warm terracotta arches and glowing ambient accents",
    image: "/images/amber-bar.jpg",
    gridClass: "md:col-span-4 aspect-[4/3] md:aspect-[4/4]",
  },
  {
    id: "jacuzzi-hydro-suite",
    title: "Jacuzzi Hydro Suite",
    alt: "Private Jacuzzi hydrotherapy suite designed for deep thermal muscle relaxation",
    image: "/images/jacuzzi-hydro-suite.jpg",
    gridClass: "md:col-span-4 aspect-[4/3] md:aspect-[4/4]",
  },
  {
    id: "massage-therapy-room",
    title: "Massage Therapy Room",
    alt: "Pristine white linens, plush towels, and warm oil warmers prepared before each guest",
    image: "/images/canopy-treatment-room.jpg",
    gridClass: "md:col-span-4 aspect-[4/3] md:aspect-[4/4]",
  },
];

export interface GuestStory {
  id: string;
  author: string;
  quote: string;
  label: string;
}

export const GUEST_STORIES: GuestStory[] = [
  {
    id: "priya-mehta",
    author: "Priya Mehta",
    quote:
      "I booked a massage. I left feeling like I'd been away for the weekend.",
    label: "Verified Google Review Â· Surat",
  },
  {
    id: "aarav-meher",
    author: "Aarav & Meher",
    quote:
      "We came in after weeks of continuous travel. It felt like a five-star retreat, quietly, in our own city.",
    label: "Verified Google Review Â· Surat",
  },
  {
    id: "devang-patel",
    author: "Devang Patel",
    quote:
      "I've been to spas across Mumbai and Bangalore. This is the first space where I truly put my phone away.",
    label: "Verified Google Review Â· Surat",
  },
  {
    id: "ananya-sharma",
    author: "Ananya Sharma",
    quote:
      "The room, the lighting, the warm tea afterwards â€” every detail is chosen to make you feel cared for.",
    label: "Verified Google Review Â· Surat",
  },
];

export interface MembershipPlan {
  id: string;
  name: string;
  investment: string;
  walletCredit: string;
  popular?: boolean;
  features: string[];
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "silver",
    name: "Silver Membership",
    investment: "â‚¹50,000 / investment",
    walletCredit: "â‚¹1,20,000 WALLET CREDIT",
    features: [
      "â‚¹1,20,000 Total Wallet Credit (2.4x Value)",
      "16 Standard Spa Therapies",
      "+ 4 Complimentary Bonus Sessions",
      "20 Total Spa Sessions",
      "Priority Scheduling & Preferred Rates",
    ],
  },
  {
    id: "gold",
    name: "Gold Membership",
    investment: "â‚¹1,00,000 / investment",
    walletCredit: "â‚¹2,50,000 WALLET CREDIT",
    popular: true,
    features: [
      "â‚¹2,50,000 Total Wallet Credit (2.5x Value)",
      "32 Standard Spa Therapies",
      "+ 10 Complimentary Bonus Sessions",
      "42 Total Spa Sessions",
      "Priority Evening & Weekend Slots",
      "Shareable with Family & Friends",
    ],
  },
  {
    id: "platinum",
    name: "Platinum Membership",
    investment: "â‚¹2,00,000 / investment",
    walletCredit: "â‚¹5,00,000 WALLET CREDIT",
    features: [
      "â‚¹5,00,000 Total Wallet Credit (2.5x Value)",
      "75 Standard Spa Therapies",
      "+ 15 Complimentary Bonus Sessions",
      "90 Total Spa Sessions",
      "VIP Private Suite Access",
      "Unlimited Hydrotherapy & Pool Access",
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: "Can I book for two people?",
    answer:
      "Yes, we offer private couples' sanctuary suites and custom duo therapy packages tailored for side-by-side relaxation.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "We strongly recommend reserving in advance to ensure your preferred time slot, therapist, and treatment suite setup.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes, complimentary private valet parking is provided for all our guests right at our main entrance.",
  },
  {
    question: "What should I bring?",
    answer:
      "Simply bring yourself. Fresh organic cotton linens, plush robes, footwear, and premium shower amenities are provided.",
  },
];

export const INSTAGRAM_STRIP_IMAGES = [
  {
    src: "/images/reception-interior.jpg",
    alt: "Rivona The House Of Wellness reception sanctuary",
  },
  {
    src: "/images/lounge-moment.jpg",
    alt: "Take a moment lounge at Rivona The House Of Wellness",
  },
  {
    src: "/images/amber-bar.jpg",
    alt: "Amber herbal tea and wellness bar at Rivona",
  },
  {
    src: "/images/canopy-treatment-room.jpg",
    alt: "Canopy therapy suite at Rivona The House Of Wellness",
  },
  {
    src: "/images/wellness-shelves.jpg",
    alt: "Botanical oils and elixirs on warm illuminated shelves",
  },
  {
    src: "/images/jacuzzi-hydro-suite.jpg",
    alt: "Private Jacuzzi suite at Rivona The House Of Wellness",
  },
];
