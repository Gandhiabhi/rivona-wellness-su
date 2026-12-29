export type ServiceCategory =
  | "BASIC THERAPY"
  | "PREMIUM THERAPY"
  | "BEAUTY THERAPY"
  | "COUPLE THERAPY";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "BASIC THERAPY",
  "PREMIUM THERAPY",
  "BEAUTY THERAPY",
  "COUPLE THERAPY",
];

export interface ServiceRate {
  label: string;
  price: string;
}

export interface SpaService {
  slug: string;
  title: string;
  category: ServiceCategory;
  rates: ServiceRate[];
  priceSummary: string;
  description: string;
  highlights: string[];
  image: string;
}

export const SPA_SERVICES: SpaService[] = [
  // BASIC THERAPY (9)
  {
    slug: "aromatherapy-massage",
    title: "Aromatherapy Massage",
    category: "BASIC THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹4,500" },
      { label: "90 Min", price: "â‚¹6,000" },
    ],
    priceSummary: "60 Min: â‚¹4,500 Â· 90 Min: â‚¹6,000",
    description:
      "Aromatherapy Massage uses soothing essential oils to relax your mind and body. It helps reduce stress, improve mood, and promote deep relaxation.",
    highlights: [
      "Essential oil aromatherapy",
      "Mood & stress balance",
      "60 & 90 min options",
    ],
    image: "/images/wellness-shelves.jpg",
  },
  {
    slug: "swedish-massage",
    title: "Swedish Massage",
    category: "BASIC THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹5,500" },
      { label: "90 Min", price: "â‚¹7,500" },
    ],
    priceSummary: "60 Min: â‚¹5,500 Â· 90 Min: â‚¹7,500",
    description:
      "Swedish Massage uses gentle, long strokes to relax muscles and improve circulation. It helps reduce stress, ease tension, and promote full-body relaxation.",
    highlights: [
      "Long flowing strokes",
      "Circulation boost",
      "Full-body relaxation",
    ],
    image: "/images/sanctuary-suite.jpg",
  },
  {
    slug: "balinese-massage",
    title: "Balinese Massage",
    category: "BASIC THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹5,500" },
      { label: "90 Min", price: "â‚¹7,500" },
    ],
    priceSummary: "60 Min: â‚¹5,500 Â· 90 Min: â‚¹7,500",
    description:
      "Balinese Massage uses gentle pressure and aromatherapy to relax the body. It relieves tension and improves overall balance.",
    highlights: [
      "Gentle palm pressure",
      "Aromatherapy elements",
      "Holistic tension relief",
    ],
    image: "/images/canopy-treatment-room.jpg",
  },
  {
    slug: "deep-tissue-massage",
    title: "Deep Tissue Massage",
    category: "BASIC THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹7,000" },
      { label: "90 Min", price: "â‚¹9,000" },
    ],
    priceSummary: "60 Min: â‚¹7,000 Â· 90 Min: â‚¹9,000",
    description:
      "Deep Tissue Massage targets deeper muscle layers to release tight knots. It helps reduce chronic pain and improves muscle flexibility.",
    highlights: [
      "Deep muscle knot pressure",
      "Chronic pain relief",
      "Improved muscle flexibility",
    ],
    image: "/images/golden-glow-room.jpg",
  },
  {
    slug: "traditional-thai-massage",
    title: "Traditional Thai Massage",
    category: "BASIC THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹3,500" },
      { label: "90 Min", price: "â‚¹5,000" },
    ],
    priceSummary: "60 Min: â‚¹3,500 Â· 90 Min: â‚¹5,000",
    description:
      "Traditional Thai Massage uses stretching and pressure techniques to relax the body. It improves flexibility, relieves tension, and boosts energy flow.",
    highlights: [
      "Passive yoga stretching",
      "Energy flow revival",
      "Joint flexibility boost",
    ],
    image: "/images/sculpted-ceiling-suite.jpg",
  },
  {
    slug: "lomi-lomi-massage",
    title: "Lomi Lomi Massage",
    category: "BASIC THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹6,000" },
      { label: "90 Min", price: "â‚¹8,500" },
    ],
    priceSummary: "60 Min: â‚¹6,000 Â· 90 Min: â‚¹8,500",
    description:
      "Lomi Lomi Massage uses long, flowing strokes to calm the body and mind. It promotes deep relaxation and emotional balance.",
    highlights: [
      "Rhythmic Hawaiian strokes",
      "Emotional balance",
      "Deep mind-body calm",
    ],
    image: "/images/hydro-bath-suite.jpg",
  },
  {
    slug: "sports-massage",
    title: "Sports Massage",
    category: "BASIC THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹7,500" },
      { label: "90 Min", price: "â‚¹9,500" },
    ],
    priceSummary: "60 Min: â‚¹7,500 Â· 90 Min: â‚¹9,500",
    description:
      "Sports Massage targets tense muscles caused by physical activity. It helps improve performance, reduce pain, and speed up recovery.",
    highlights: [
      "Post-workout recovery",
      "Targeted muscle release",
      "Performance enhancement",
    ],
    image: "/images/sanctuary-suite.jpg",
  },
  {
    slug: "foot-massage",
    title: "Foot Massage",
    category: "BASIC THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹2,500" },
      { label: "90 Min", price: "â‚¹3,500" },
    ],
    priceSummary: "60 Min: â‚¹2,500 Â· 90 Min: â‚¹3,500",
    description:
      "Foot Massage applies pressure to specific points on the feet to relax the whole body. It improves circulation, reduces stress, and relieves foot pain.",
    highlights: [
      "Reflexology pressure points",
      "Circulation boost",
      "Foot pain & stress relief",
    ],
    image: "/images/lounge-moment.jpg",
  },
  {
    slug: "back-massage",
    title: "Back Massage",
    category: "BASIC THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹4,000" },
      { label: "90 Min", price: "â‚¹5,000" },
    ],
    priceSummary: "60 Min: â‚¹4,000 Â· 90 Min: â‚¹5,000",
    description:
      "Back Massage focuses on the upper, mid, and lower back to release tight muscles. It reduces pain, eases tension, and promotes relaxation.",
    highlights: [
      "Upper, mid & lower back focus",
      "Tight muscle release",
      "Spinal tension relief",
    ],
    image: "/images/golden-glow-room.jpg",
  },

  // PREMIUM THERAPY (8)
  {
    slug: "hot-stone-massage-premium",
    title: "Hot Stone Massage",
    category: "PREMIUM THERAPY",
    rates: [{ label: "90 Min", price: "â‚¹10,500" }],
    priceSummary: "90 Min: â‚¹10,500",
    description:
      "Hot Stone Massage uses warm, smooth stones to relax deep muscles. It melts tension, boosts circulation, and calms the mind.",
    highlights: [
      "Warm basalt stone heat",
      "Deep muscular relaxation",
      "Circulation boost",
    ],
    image: "/images/firelight-lounge.jpg",
  },
  {
    slug: "potli-massage",
    title: "Potli Massage",
    category: "PREMIUM THERAPY",
    rates: [{ label: "90 Min", price: "â‚¹8,000" }],
    priceSummary: "90 Min: â‚¹8,000",
    description:
      "Potli Massage uses warm herbal pouches to soothe the body. It relieves pain, improves circulation, and relaxes stiff muscles.",
    highlights: [
      "Warm herbal pouch therapy",
      "Stiff muscle relief",
      "Joint pain reduction",
    ],
    image: "/images/canopy-treatment-room.jpg",
  },
  {
    slug: "bamboo-massage",
    title: "Bamboo Massage",
    category: "PREMIUM THERAPY",
    rates: [{ label: "90 Min", price: "â‚¹11,000" }],
    priceSummary: "90 Min: â‚¹11,000",
    description:
      "Warm bamboo tools glide over the body to ease tightness. Great for improving circulation and reducing muscle soreness.",
    highlights: [
      "Warm bamboo gliding tools",
      "Soreness reduction",
      "Deep pressure relief",
    ],
    image: "/images/sculpted-ceiling-suite.jpg",
  },
  {
    slug: "acupressure-massage",
    title: "Acupressure Massage",
    category: "PREMIUM THERAPY",
    rates: [{ label: "90 Min", price: "â‚¹7,000" }],
    priceSummary: "90 Min: â‚¹7,000",
    description:
      "Acupressure Massage applies gentle pressure to specific energy points. It relieves pain, reduces stress, and restores natural balance.",
    highlights: [
      "Targeted energy points",
      "Natural balance restoration",
      "Stress & pain relief",
    ],
    image: "/images/sanctuary-suite.jpg",
  },
  {
    slug: "shirodhara-massage",
    title: "Shirodhara Massage",
    category: "PREMIUM THERAPY",
    rates: [{ label: "120 Min", price: "â‚¹25,000" }],
    priceSummary: "120 Min: â‚¹25,000",
    description:
      "A calming Ayurvedic therapy where warm medicated oil is gently poured on the forehead to relax the mind. It helps reduce stress, improves sleep, and brings deep mental relaxation.",
    highlights: [
      "Warm medicated oil stream",
      "Deep mental calm",
      "Sleep & stress improvement",
    ],
    image: "/images/golden-glow-room.jpg",
  },
  {
    slug: "special-jacuzzi",
    title: "Special Jacuzzi",
    category: "PREMIUM THERAPY",
    rates: [{ label: "90 Min", price: "â‚¹10,000" }],
    priceSummary: "90 Min: â‚¹10,000",
    description:
      "A soothing hydrotherapy experience with warm, bubbling water to relax your muscles. Perfect for deep relaxation, stress relief, and rejuvenation of mind and body.",
    highlights: [
      "Bubbling hydrotherapy jet",
      "Full body rejuvenation",
      "Deep stress relief",
    ],
    image: "/images/jacuzzi-hydro-suite.jpg",
  },
  {
    slug: "swimming-pool",
    title: "Swimming Pool Experience",
    category: "PREMIUM THERAPY",
    rates: [{ label: "120 Min", price: "â‚¹15,000" }],
    priceSummary: "120 Min: â‚¹15,000",
    description:
      "Gentle water pressure and movement help relax muscles and ease body tension. Perfect for a refreshing, low-impact massage experience in the pool.",
    highlights: [
      "Refreshing water pressure",
      "Low-impact muscle relax",
      "Total body ease",
    ],
    image: "/images/lobby-arched.jpg",
  },
  {
    slug: "special-ice-bath",
    title: "Special Ice Bath",
    category: "PREMIUM THERAPY",
    rates: [{ label: "30 Min", price: "â‚¹3,000" }],
    priceSummary: "30 Min: â‚¹3,000",
    description:
      "A cold-water immersion treatment that reduces muscle soreness, boosts recovery, and refreshes the body by improving circulation and reducing inflammation.",
    highlights: [
      "Cold-water immersion",
      "Inflammation reduction",
      "Rapid recovery boost",
    ],
    image: "/images/hydro-bath-suite.jpg",
  },

  // BEAUTY THERAPY (7)
  {
    slug: "full-body-scrub",
    title: "Full Body Scrub",
    category: "BEAUTY THERAPY",
    rates: [{ label: "60 Min", price: "â‚¹4,000" }],
    priceSummary: "60 Min: â‚¹4,000",
    description:
      "A skin-exfoliating treatment that removes dead cells for smoother, brighter skin. It helps improve texture, glow, and overall skin softness.",
    highlights: [
      "Dead skin exfoliation",
      "Texture & glow boost",
      "Smooth skin softness",
    ],
    image: "/images/wellness-shelves.jpg",
  },
  {
    slug: "full-body-cream-massage",
    title: "Full Body Cream Massage",
    category: "BEAUTY THERAPY",
    rates: [{ label: "60 Min", price: "â‚¹4,000" }],
    priceSummary: "60 Min: â‚¹4,000",
    description:
      "A soothing massage using rich cream to deeply moisturize and soften the skin. It enhances relaxation while improving skin texture and glow.",
    highlights: [
      "Deep skin hydration",
      "Rich cream massage",
      "Glow & texture enhancement",
    ],
    image: "/images/sanctuary-suite.jpg",
  },
  {
    slug: "manicure-beauty",
    title: "Manicure",
    category: "BEAUTY THERAPY",
    rates: [{ label: "Session", price: "â‚¹3,500" }],
    priceSummary: "Session: â‚¹3,500",
    description:
      "A hand and nail care treatment that cleans, shapes, and nourishes your nails. It leaves your hands soft, polished, and well-groomed.",
    highlights: [
      "Hand & nail cleaning",
      "Nail shaping & nourish",
      "Soft well-groomed hands",
    ],
    image: "/images/lounge-moment.jpg",
  },
  {
    slug: "pedicure-beauty",
    title: "Pedicure",
    category: "BEAUTY THERAPY",
    rates: [{ label: "Session", price: "â‚¹3,500" }],
    priceSummary: "Session: â‚¹3,500",
    description:
      "A foot care treatment that cleans, exfoliates, and softens your feet. It improves nail health and leaves your feet fresh, smooth, and relaxed.",
    highlights: [
      "Foot exfoliation & softening",
      "Nail health care",
      "Fresh & smooth feet",
    ],
    image: "/images/amber-bar.jpg",
  },
  {
    slug: "manicure-pedicure-combo",
    title: "Manicure + Pedicure",
    category: "BEAUTY THERAPY",
    rates: [{ label: "Combo Session", price: "â‚¹6,000" }],
    priceSummary: "Combo Session: â‚¹6,000",
    description:
      "A complete hand and foot care combo that cleans, shapes, and pampers your nails. It leaves both hands and feet soft, fresh, and beautifully groomed.",
    highlights: [
      "Complete hand & foot combo",
      "Full nail pampering",
      "Beautifully groomed nails",
    ],
    image: "/images/reception-interior.jpg",
  },
  {
    slug: "face-massage-beauty",
    title: "Face Massage",
    category: "BEAUTY THERAPY",
    rates: [{ label: "Session", price: "â‚¹2,500" }],
    priceSummary: "Session: â‚¹2,500",
    description:
      "A soothing treatment that relaxes facial muscles and boosts blood circulation. Helps rejuvenate the skin, giving a fresh and glowing appearance.",
    highlights: [
      "Facial muscle relax",
      "Circulation & glow boost",
      "Skin rejuvenation",
    ],
    image: "/images/sculpted-ceiling-suite.jpg",
  },
  {
    slug: "candle-massage-beauty",
    title: "Candle Massage",
    category: "BEAUTY THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹8,000" },
      { label: "90 Min", price: "â‚¹10,000" },
    ],
    priceSummary: "60 Min: â‚¹8,000 Â· 90 Min: â‚¹10,000",
    description:
      "A warm, aromatic massage using melted candle wax to deeply relax the body. Nourishes the skin while easing stress and muscle tension.",
    highlights: [
      "Warm aromatic candle wax",
      "Deep skin nourishment",
      "Stress & tension relief",
    ],
    image: "/images/firelight-lounge.jpg",
  },

  // COUPLE THERAPY (2)
  {
    slug: "couple-massage",
    title: "Couple Massage",
    category: "COUPLE THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹8,000" },
      { label: "90 Min", price: "â‚¹10,000" },
    ],
    priceSummary: "60 Min: â‚¹8,000 Â· 90 Min: â‚¹10,000",
    description:
      "A relaxing massage experience enjoyed side-by-side with your partner. Perfect for bonding, unwinding, and sharing calm moments together.",
    highlights: [
      "Side-by-side couple treatment",
      "Partner bonding & unwinding",
      "Calm shared sanctuary setting",
    ],
    image: "/images/couple-suite-jacuzzi.jpg",
  },
  {
    slug: "special-couple-massage",
    title: "Special Couple Massage",
    category: "COUPLE THERAPY",
    rates: [
      { label: "60 Min", price: "â‚¹15,000" },
      { label: "90 Min", price: "â‚¹25,000" },
    ],
    priceSummary: "60 Min: â‚¹15,000 Â· 90 Min: â‚¹25,000",
    description:
      "A premium dual massage for partners to relax together. Creates a soothing, intimate experience in a calm setting.",
    highlights: [
      "Premium dual massage",
      "Intimate private suite",
      "Soothing luxury setting",
    ],
    image: "/images/jacuzzi-hydro-suite.jpg",
  },
];

export const FEATURED_SERVICE_SLUGS = [
  "deep-tissue-massage",
  "traditional-thai-massage",
  "swedish-massage",
  "hot-stone-massage-premium",
  "aromatherapy-massage",
];

export function getFeaturedServices(): SpaService[] {
  return FEATURED_SERVICE_SLUGS.map((slug) =>
    SPA_SERVICES.find((service) => service.slug === slug)
  ).filter((s): s is SpaService => Boolean(s));
}

export function getServicesByCategory(category: ServiceCategory): SpaService[] {
  return SPA_SERVICES.filter((service) => service.category === category);
}

export function getServiceBySlug(slug: string): SpaService | undefined {
  return SPA_SERVICES.find((service) => service.slug === slug);
}
