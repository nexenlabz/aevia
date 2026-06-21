export type Variant = { label: string; sub: string; price: number };
export type FAQ = { q: string; a: string };
export type Science = { title: string; body: string };

export type Product = {
  slug: string;
  name: string;
  line: string;
  category: string;
  pathway: "metabolic" | "longevity" | "recovery" | "hormones";
  price: number;
  compareAt?: number;
  cadence: string;
  badge?: string;
  rating: number;
  reviews: number;
  blurb: string;
  hero: string;
  image: string;
  gallery: string[];
  benefits: string[];
  highlights: string[];
  variants: Variant[];
  science: Science[];
  included: string[];
  dosing: string;
  faqs: FAQ[];
  bestseller?: boolean;
};

const sharedHighlights = [
  "Care guided by U.S.-licensed physicians",
  "Free, expedited 2-day shipping",
  "Transparent, all-in pricing — no hidden fees",
  "100% online — no in-person visit required",
];

const sharedFaqs: FAQ[] = [
  {
    q: "Is a prescription required?",
    a: "Yes. Every Aevia protocol is reviewed and prescribed by a licensed physician based on your secure medical intake. There is no obligation until a provider approves your plan.",
  },
  {
    q: "How fast will it ship?",
    a: "Once your provider approves your intake (typically within 48 hours), an FDA-registered U.S. pharmacy prepares your order and ships it with free 2-day delivery.",
  },
  {
    q: "Can I pause or cancel anytime?",
    a: "Always. Protocols are month-to-month with no lock-in. Pause, adjust your dose, or cancel from your member portal — your care team is one message away.",
  },
];

export const products: Product[] = [
  {
    slug: "renew-glp1",
    name: "Renew",
    line: "GLP-1 Metabolic Protocol",
    category: "Weight & Metabolic Health",
    pathway: "metabolic",
    price: 329,
    compareAt: 449,
    cadence: "per month",
    badge: "Most chosen",
    rating: 4.9,
    reviews: 318,
    bestseller: true,
    blurb:
      "A physician-guided GLP-1 protocol that quiets appetite at the source — so consistency finally feels effortless, not forced.",
    hero: "/images/product-1.jpg",
    image: "/images/product-1.jpg",
    gallery: [
      "/images/product-1.jpg",
      "/images/product-4.jpg",
      "/images/product-6.jpg",
      "/images/spa-1.jpg",
    ],
    benefits: [
      "Average 15–20% body-weight reduction over 12 months",
      "Natural appetite control and fewer cravings",
      "Steadier blood sugar and improved insulin sensitivity",
      "Lower inflammation and more daily energy",
      "Sustainable results — designed to prevent the rebound",
    ],
    highlights: sharedHighlights,
    variants: [
      { label: "Injectable", sub: "Weekly · titrated dosing", price: 329 },
      { label: "Oral (RDT)", sub: "Daily dissolvable tablet", price: 289 },
    ],
    science: [
      {
        title: "What it is",
        body: "GLP-1 (glucagon-like peptide-1) is a signaling molecule your gut already makes after a meal. Our protocol gently restores that signal — telling the brain you are satisfied and the pancreas to balance glucose.",
      },
      {
        title: "Why it works when diets don't",
        body: "Dieting fights your hormones with willpower. GLP-1 works with your biology: it slows gastric emptying and turns down the 'food noise,' so eating less stops feeling like a battle.",
      },
      {
        title: "Titrated, not blunt",
        body: "Your physician escalates dose slowly to find your minimum effective level — maximizing results while keeping side effects mild and manageable.",
      },
    ],
    included: [
      "Physician evaluation & prescription",
      "Pharmacy-compounded medication kit",
      "Titration schedule + dosing guide",
      "Ongoing clinical messaging & dose adjustments",
    ],
    dosing: "Once weekly, self-administered. Most members start at 0.25mg and titrate up under physician guidance.",
    faqs: [
      {
        q: "How quickly will I see results?",
        a: "Most members notice quieter cravings within 1–2 weeks and measurable changes within the first month. Significant results typically build over 3–6 months of consistency.",
      },
      {
        q: "Do I have to exercise?",
        a: "It is not required, but movement amplifies results and protects lean mass. Because the protocol reduces hunger, members find healthy habits far easier to keep.",
      },
      ...sharedFaqs,
    ],
  },
  {
    slug: "vital-nad",
    name: "Vital",
    line: "NAD+ Cellular Energy",
    category: "Energy & Longevity",
    pathway: "longevity",
    price: 289,
    compareAt: 349,
    cadence: "per month",
    badge: "Longevity favorite",
    rating: 4.8,
    reviews: 204,
    blurb:
      "Replenish the coenzyme your cells use to make energy and repair DNA. The foundation of a longevity protocol.",
    hero: "/images/product-6.jpg",
    image: "/images/product-6.jpg",
    gallery: ["/images/product-6.jpg", "/images/product-5.jpg", "/images/botanical-1.jpg", "/images/spa-2.jpg"],
    benefits: [
      "More consistent, all-day cellular energy",
      "Supports DNA repair and healthy aging pathways",
      "Sharper focus and reduced brain fog",
      "Faster recovery from physical and mental fatigue",
    ],
    highlights: sharedHighlights,
    variants: [
      { label: "Subcutaneous", sub: "Self-administered · 2× weekly", price: 289 },
      { label: "Nasal spray", sub: "Daily · needle-free", price: 269 },
    ],
    science: [
      { title: "What it is", body: "NAD+ is a coenzyme in every cell that powers mitochondria and activates repair enzymes. Levels fall steadily with age." },
      { title: "Why restore it", body: "Replenishing NAD+ supports the machinery of energy and cellular maintenance that naturally declines after 40." },
      { title: "Guided dosing", body: "Your physician sets a cadence that fits your labs and goals — no guesswork, no megadosing." },
    ],
    included: ["Physician evaluation & prescription", "NAD+ kit from a U.S. pharmacy", "Dosing guide", "Ongoing clinical support"],
    dosing: "Twice weekly subcutaneous, or daily nasal spray. Personalized by your provider.",
    faqs: sharedFaqs,
  },
  {
    slug: "elevate-gh",
    name: "Elevate",
    line: "Sermorelin GH Support",
    category: "Hormone Balance",
    pathway: "hormones",
    price: 299,
    cadence: "per month",
    rating: 4.8,
    reviews: 142,
    blurb:
      "Encourage your body's own growth-hormone rhythm for deeper sleep, leaner recovery, and steadier vitality.",
    hero: "/images/product-5.jpg",
    image: "/images/product-5.jpg",
    gallery: ["/images/product-5.jpg", "/images/product-2.jpg", "/images/botanical-2.jpg", "/images/spa-1.jpg"],
    benefits: [
      "Deeper, more restorative sleep",
      "Improved body composition and recovery",
      "Steadier mood and daytime energy",
      "Works with your natural rhythm, not against it",
    ],
    highlights: sharedHighlights,
    variants: [
      { label: "Injectable", sub: "Nightly · micro-dose", price: 299 },
    ],
    science: [
      { title: "What it is", body: "Sermorelin prompts the pituitary to release your own growth hormone in a natural, pulsatile pattern." },
      { title: "Why it's gentle", body: "Because it works upstream, your body keeps its own feedback loops intact — a measured approach to hormone support." },
      { title: "Physician-led", body: "Dosing is calibrated to your labs and reviewed regularly by your care team." },
    ],
    included: ["Physician evaluation & prescription", "Sermorelin kit", "Nightly dosing guide", "Ongoing clinical support"],
    dosing: "Micro-dose nightly before sleep, as directed by your physician.",
    faqs: sharedFaqs,
  },
  {
    slug: "restore-ss31",
    name: "Restore",
    line: "SS-31 Recovery & Repair",
    category: "Gut & Recovery",
    pathway: "recovery",
    price: 349,
    cadence: "per month",
    rating: 4.7,
    reviews: 96,
    blurb:
      "A mitochondria-targeted peptide for athletes and the always-on — rebuild from the inside, recover faster.",
    hero: "/images/product-2.jpg",
    image: "/images/product-2.jpg",
    gallery: ["/images/product-2.jpg", "/images/product-3.jpg", "/images/botanical-3.jpg", "/images/spa-2.jpg"],
    benefits: [
      "Faster recovery and reduced fatigue",
      "Supports mitochondrial efficiency",
      "Eases everyday inflammation",
      "Pairs well with training and metabolic protocols",
    ],
    highlights: sharedHighlights,
    variants: [
      { label: "Injectable", sub: "Cycled · 5 days on", price: 349 },
    ],
    science: [
      { title: "What it is", body: "SS-31 concentrates in mitochondria, stabilizing the membranes where your cells produce energy." },
      { title: "Why it matters", body: "Healthier mitochondria mean better recovery, less fatigue, and more resilience under load." },
      { title: "Cycled care", body: "Used in physician-set cycles to match your training and recovery needs." },
    ],
    included: ["Physician evaluation & prescription", "SS-31 kit", "Cycle & dosing guide", "Ongoing clinical support"],
    dosing: "Cycled dosing as directed — typically five days on, two off.",
    faqs: sharedFaqs,
  },
  {
    slug: "kindle-b12",
    name: "Kindle",
    line: "Metabolic B12 + MIC",
    category: "Weight & Metabolic Health",
    pathway: "metabolic",
    price: 149,
    cadence: "per month",
    badge: "Best value",
    rating: 4.7,
    reviews: 173,
    blurb:
      "A gentle metabolic primer — lipotropic MIC plus methyl-B12 to support energy and fat metabolism.",
    hero: "/images/product-3.jpg",
    image: "/images/product-3.jpg",
    gallery: ["/images/product-3.jpg", "/images/product-4.jpg", "/images/botanical-1.jpg", "/images/spa-1.jpg"],
    benefits: [
      "Supports healthy fat metabolism",
      "Lifts energy without stimulants",
      "An easy, affordable entry point",
      "Complements GLP-1 protocols",
    ],
    highlights: sharedHighlights,
    variants: [
      { label: "Injectable", sub: "Weekly · self-administered", price: 149 },
    ],
    science: [
      { title: "What it is", body: "MIC (methionine, inositol, choline) are lipotropic compounds that help the body process fat; methyl-B12 supports energy metabolism." },
      { title: "Why start here", body: "A low-commitment way to support your metabolism while you decide on a fuller protocol." },
      { title: "Simple cadence", body: "A quick weekly injection, guided by your provider." },
    ],
    included: ["Physician evaluation & prescription", "B12 + MIC kit", "Weekly dosing guide", "Ongoing clinical support"],
    dosing: "Once weekly, self-administered.",
    faqs: sharedFaqs,
  },
  {
    slug: "clarity-glutathione",
    name: "Clarity",
    line: "Glutathione Detox + Glow",
    category: "Energy & Longevity",
    pathway: "longevity",
    price: 199,
    cadence: "per month",
    rating: 4.8,
    reviews: 128,
    blurb:
      "The master antioxidant — support detox pathways, skin radiance, and cellular defense.",
    hero: "/images/product-4.jpg",
    image: "/images/product-4.jpg",
    gallery: ["/images/product-4.jpg", "/images/product-1.jpg", "/images/botanical-2.jpg", "/images/spa-2.jpg"],
    benefits: [
      "Supports the body's natural detox pathways",
      "Promotes brighter, clearer skin",
      "Antioxidant defense at the cellular level",
      "Pairs beautifully with NAD+",
    ],
    highlights: sharedHighlights,
    variants: [
      { label: "Subcutaneous", sub: "2× weekly", price: 199 },
      { label: "Oral liposomal", sub: "Daily capsule", price: 169 },
    ],
    science: [
      { title: "What it is", body: "Glutathione is your cells' master antioxidant, central to detoxification and defense against oxidative stress." },
      { title: "Why supplement", body: "Levels decline with age and stress; restoring them supports skin, liver, and cellular health." },
      { title: "Guided use", body: "Dosing and form chosen with your physician to fit your goals." },
    ],
    included: ["Physician evaluation & prescription", "Glutathione kit", "Dosing guide", "Ongoing clinical support"],
    dosing: "Twice weekly subcutaneous, or daily oral liposomal.",
    faqs: sharedFaqs,
  },
];

export const pathways = [
  {
    key: "metabolic" as const,
    title: "Weight & Metabolic Health",
    copy: "Support healthy weight regulation, insulin sensitivity, and a metabolism that works with you.",
    cta: "Support metabolic health",
    image: "/images/path-weight.jpg",
  },
  {
    key: "longevity" as const,
    title: "Energy & Longevity",
    copy: "Enhance daily energy, resilience, and the cellular pathways behind healthy aging.",
    cta: "Boost your energy",
    image: "/images/path-vitality.jpg",
  },
  {
    key: "recovery" as const,
    title: "Gut & Recovery",
    copy: "Restore digestive balance, improve recovery, and rebuild from the inside out.",
    cta: "Restore & recover",
    image: "/images/path-gut.jpg",
  },
  {
    key: "hormones" as const,
    title: "Hormone Balance",
    copy: "Address the hormonal shifts that quietly reshape energy, mood, sleep, and vitality.",
    cta: "Balance your hormones",
    image: "/images/path-balance.jpg",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function relatedProducts(slug: string, count = 3): Product[] {
  return products.filter((p) => p.slug !== slug).slice(0, count);
}
