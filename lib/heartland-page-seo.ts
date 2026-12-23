import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { heartlandSite } from "@/lib/heartland-site";

export type HeartlandFaqItem = { question: string; answer: string };

export type HeartlandPageSeoEntry = {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  breadcrumbName: string;
  /** Visible geographic anchor for humans + answer engines (North Las Vegas / Tule Springs). */
  geoSummary: string;
  /** Page-specific quick answers — must appear on-page for FAQPage schema. */
  aeoFaqs: HeartlandFaqItem[];
};

const sharedGeo =
  "North Las Vegas, Nevada · Tule Springs corridor · D.R. Horton Heartland Cottages";

const baseKeywords = [...heartlandSite.keywords];

export const heartlandPageSeo = {
  "/": {
    path: "/",
    title: heartlandSite.title,
    description: heartlandSite.metaDescription,
    keywords: baseKeywords,
    h1: heartlandSite.h1,
    breadcrumbName: "Home",
    geoSummary: `${sharedGeo} — buyer representation with Dr. Jan Duffy, REALTOR® S.0197614.LLC`,
    aeoFaqs: [
      {
        question:
          "Who helps me find a home at Heartland Cottages at Tule Springs?",
        answer:
          "Dr. Jan Duffy provides independent buyer representation at D.R. Horton Heartland Cottages in North Las Vegas. She compares 1550, 1700, and 1865 Cottages plans, registers you with the builder on the first model visit, and runs a parallel MLS search in the Tule Springs corridor.",
      },
      {
        question: "What city is Heartland Cottages located in?",
        answer:
          "Heartland Cottages at Tule Springs is in North Las Vegas, Nevada, in the Tule Springs area north of the 215 Beltway. D.R. Horton lists the sales office at 358 Tiffany Springs Ave., North Las Vegas, NV 89084.",
      },
    ],
  },
  "/listings": {
    path: "/listings",
    title: `Heartland Cottages MLS Listings | North Las Vegas | Dr. Jan Duffy`,
    description:
      "Search MLS homes for sale near Heartland Cottages at Tule Springs, North Las Vegas with Dr. Jan Duffy’s RealScout office listings — compare resale inventory while you tour new Cottages plans.",
    keywords: [
      ...baseKeywords,
      "Heartland Cottages MLS listings",
      "homes for sale near Heartland Cottages",
      "Tule Springs North Las Vegas homes for sale",
    ],
    h1: "MLS homes for sale near Heartland Cottages",
    breadcrumbName: "Homes for Sale",
    geoSummary: `${sharedGeo} — live MLS search for North Las Vegas and nearby Tule Springs neighborhoods`,
    aeoFaqs: [
      {
        question:
          "Can I search resale homes while buying new at Heartland Cottages?",
        answer:
          "Yes. Use the RealScout MLS search on heartlandlasvegas.com to view North Las Vegas and Tule Springs-area resale listings with Dr. Jan Duffy while you compare Heartland Cottages floor plans.",
      },
    ],
  },
  "/floor-plans": {
    path: "/floor-plans",
    title: `Heartland Cottages Floor Plans (1550, 1700, 1865) | Dr. Jan Duffy`,
    description:
      "Compare D.R. Horton Heartland Cottages 1550, 1700, and 1865 plans in North Las Vegas with Dr. Jan Duffy — layout facts from builder materials, then search nearby MLS homes.",
    keywords: [
      ...baseKeywords,
      "Heartland Cottages 1550 vs 1700",
      "Heartland Cottages 1865 floor plan",
      "D.R. Horton Cottages square footage",
    ],
    h1: "Heartland Cottages floor plans: 1550, 1700, and 1865",
    breadcrumbName: "Floor Plans",
    geoSummary: `${sharedGeo} — compare two-story Cottages plans before you choose a lot`,
    aeoFaqs: [
      {
        question: "How many square feet are the Heartland Cottages plans?",
        answer:
          "D.R. Horton publishes approximately 1,550 sq. ft. on the 1550 plan, about 1,700 sq. ft. on the 1700 plan, and about 1,865 sq. ft. on the 1865 plan. Published square footage is approximate — verify on your model walk-through.",
      },
    ],
  },
  "/model-home-tours": {
    path: "/model-home-tours",
    title: `Heartland Cottages Model Home Tours | Dr. Jan Duffy`,
    description:
      "Tour Heartland Cottages model homes at Tule Springs with Dr. Jan Duffy — tour checklist, builder registration, and Calendly showing bookings for North Las Vegas buyers.",
    keywords: [
      ...baseKeywords,
      "Heartland Cottages model homes",
      "Tule Springs model home tour",
      "D.R. Horton Heartland showing",
    ],
    h1: "Heartland Cottages model home tours with Dr. Jan Duffy",
    breadcrumbName: "Model Tours",
    geoSummary: `${sharedGeo} — model tours at 358 Tiffany Springs Ave., North Las Vegas`,
    aeoFaqs: [
      {
        question: "How do I schedule a Heartland Cottages model tour?",
        answer:
          "Book a private showing through Dr. Jan Duffy’s Calendly showing link on heartlandlasvegas.com or start with a buyer consultation. Tour with your agent registered on the builder guest log the first time you visit the sales office.",
      },
    ],
  },
  "/new-construction": {
    path: "/new-construction",
    title: `Your Agent & D.R. Horton Heartland | Dr. Jan Duffy`,
    description:
      "Why North Las Vegas buyers use their own REALTOR® at D.R. Horton Heartland Cottages — builder sales vs buyer representation, registration, and contract review with Dr. Jan Duffy.",
    keywords: [
      ...baseKeywords,
      "D.R. Horton buyer agent registration",
      "new construction buyer representation Nevada",
      "Heartland Cottages real estate agent",
    ],
    h1: "Your own agent at D.R. Horton Heartland Cottages",
    breadcrumbName: "Your Agent & the Builder",
    geoSummary: `${sharedGeo} — independent buyer agent at the builder sales table`,
    aeoFaqs: [
      {
        question: "Does the D.R. Horton sales team represent me as the buyer?",
        answer:
          "The on-site sales team represents the builder. Dr. Jan Duffy represents you as the buyer — reviewing contracts, options, and timing while coordinating with the builder’s sales process at Heartland Cottages.",
      },
    ],
  },
  "/tule-springs-area-guide": {
    path: "/tule-springs-area-guide",
    title: `Tule Springs Area Guide | Heartland Cottages | Dr. Jan Duffy`,
    description:
      "Tule Springs and North Las Vegas area guide for Heartland Cottages buyers — parks, open space, US-95 and 215 commute anchors, with Dr. Jan Duffy’s home-search support.",
    keywords: [
      ...baseKeywords,
      "Tule Springs North Las Vegas living",
      "Heartland Cottages commute",
      "Floyd Lamb Park Tule Springs",
    ],
    h1: "Tule Springs area guide for Heartland Cottages buyers",
    breadcrumbName: "Tule Springs Area",
    geoSummary:
      "Tule Springs corridor · North Las Vegas, NV · near Tule Springs Fossil Beds and Floyd Lamb Park",
    aeoFaqs: [
      {
        question: "What parks are near Heartland Cottages at Tule Springs?",
        answer:
          "Nearby open-space anchors include Tule Springs Fossil Beds National Monument, Floyd Lamb Park at Tule Springs, and Aliante Nature Discovery Park. Commute ties include US-95 south and the 215 Beltway — verify drive times for your work location.",
      },
    ],
  },
  "/schools": {
    path: "/schools",
    title: `Schools Near Heartland Cottages | CCSD | Dr. Jan Duffy`,
    description:
      "CCSD schools D.R. Horton lists for Heartland Cottages — verify assignment by exact North Las Vegas address before you write an offer with Dr. Jan Duffy.",
    keywords: [
      ...baseKeywords,
      "Heartland Cottages schools",
      "CCSD schools Tule Springs",
      "Triggs Elementary North Las Vegas",
    ],
    h1: "Schools near Heartland Cottages (verify by address)",
    breadcrumbName: "Schools",
    geoSummary: `${sharedGeo} — Clark County School District assignment by street address`,
    aeoFaqs: [
      {
        question: "How do I confirm schools for a Heartland Cottages lot?",
        answer:
          "Run the exact street address through the CCSD School Information Locator. D.R. Horton marketing may list Vincent L. Triggs Elementary, Anthony Saville Middle, and Legacy High as nearby campuses — assignment follows the address, not the community name.",
      },
    ],
  },
  "/buyers": {
    path: "/buyers",
    title: `Heartland Cottages Buyer Guide | Dr. Jan Duffy`,
    description:
      "Step-by-step buyer guide for finding a home at D.R. Horton Heartland Cottages in North Las Vegas — financing, inspections, closing, and MLS backup search with Dr. Jan Duffy.",
    keywords: [
      ...baseKeywords,
      "Heartland Cottages buyer checklist",
      "new construction closing Nevada",
      "buy a home Tule Springs",
    ],
    h1: "Heartland Cottages buyer guide with Dr. Jan Duffy",
    breadcrumbName: "Buyer Guide",
    geoSummary: `${sharedGeo} — six-step buyer path from plan pick to closing`,
    aeoFaqs: [
      {
        question: "What is the first step to buy at Heartland Cottages?",
        answer:
          "Clarify which Cottages plan fits (1550, 1700, or 1865) and tour models with Dr. Jan Duffy registered on the builder guest log on your first visit — before you share contract-ready information with the builder alone.",
      },
    ],
  },
  "/home-valuation": {
    path: "/home-valuation",
    title: `Sell Near Heartland Cottages | Home Value | Dr. Jan Duffy`,
    description:
      "Request a market value or listing consult near Heartland Cottages and Tule Springs, North Las Vegas with Dr. Jan Duffy — equity context when you upsize or sell nearby.",
    keywords: [
      ...baseKeywords,
      "North Las Vegas home value",
      "sell home Tule Springs",
      "Heartland Cottages resale comparable",
    ],
    h1: "Home value and selling near Heartland Cottages",
    breadcrumbName: "Sell / Home Value",
    geoSummary: `${sharedGeo} — valuation context for North Las Vegas and Tule Springs owners`,
    aeoFaqs: [
      {
        question:
          "Can Dr. Jan Duffy help if I already own near Heartland Cottages?",
        answer:
          "Yes. Use the home valuation request to start a market snapshot for North Las Vegas or Tule Springs-area resale — useful when you are upsizing into Heartland Cottages or selling a nearby home.",
      },
    ],
  },
  "/faq": {
    path: "/faq",
    title: `Heartland Cottages FAQ | Dr. Jan Duffy`,
    description:
      "Frequently asked questions about finding a home at Heartland Cottages at Tule Springs, North Las Vegas — plans, tours, buyer agent fees, schools, and MLS search.",
    keywords: [
      ...baseKeywords,
      "Heartland Cottages FAQ",
      "Tule Springs new homes questions",
    ],
    h1: "Heartland Cottages FAQ",
    breadcrumbName: "FAQ",
    geoSummary: `${sharedGeo} — answers for buyers and answer-engine summaries`,
    aeoFaqs: [],
  },
  "/about": {
    path: "/about",
    title: `About Dr. Jan Duffy | Heartland Cottages Buyer Specialist`,
    description:
      "Meet Dr. Jan Duffy, Nevada REALTOR® S.0197614.LLC with Berkshire Hathaway HomeServices Nevada Properties — buyer specialist for Heartland Cottages at Tule Springs, North Las Vegas.",
    keywords: [
      ...baseKeywords,
      "Dr. Jan Duffy REALTOR North Las Vegas",
      "Heartland Cottages buyer agent",
    ],
    h1: "About Dr. Jan Duffy — Heartland Cottages buyer specialist",
    breadcrumbName: "About",
    geoSummary:
      "Berkshire Hathaway HomeServices Nevada Properties · Las Vegas, NV office · Heartland Cottages buyer focus",
    aeoFaqs: [
      {
        question: "What license does Dr. Jan Duffy hold in Nevada?",
        answer:
          "Dr. Jan Duffy is a Nevada REALTOR® (license S.0197614.LLC) with Berkshire Hathaway HomeServices Nevada Properties. She focuses on buyer representation for Heartland Cottages at Tule Springs and nearby North Las Vegas resale.",
      },
    ],
  },
  "/contact": {
    path: "/contact",
    title: `Contact Dr. Jan Duffy | Heartland Cottages`,
    description:
      "Contact Dr. Jan Duffy about finding a home at Heartland Cottages, North Las Vegas — message form, Calendly showing and buyer consultation with Berkshire Hathaway HomeServices Nevada Properties.",
    keywords: [
      ...baseKeywords,
      "contact Dr. Jan Duffy Heartland",
      "Heartland Cottages REALTOR email",
    ],
    h1: "Contact Dr. Jan Duffy about Heartland Cottages",
    breadcrumbName: "Contact",
    geoSummary:
      "Berkshire Hathaway HomeServices Nevada Properties · License S.0197614.LLC · Heartland Cottages buyer inquiries",
    aeoFaqs: [
      {
        question: "How do I reach Dr. Jan Duffy about Heartland Cottages?",
        answer:
          "Use the contact form on heartlandlasvegas.com or book Calendly — private showing, 30-minute buyer consultation, or 15-minute market strategy.",
      },
    ],
  },
  "/security-policy": {
    path: "/security-policy",
    title: `Security Policy | heartlandlasvegas.com`,
    description:
      "Security and privacy policy for heartlandlasvegas.com — Dr. Jan Duffy Heartland Cottages buyer site hosted on Vercel with third-party embeds (RealScout, Calendly, Follow Up Boss).",
    keywords: [
      "heartlandlasvegas.com privacy",
      "Dr. Jan Duffy website security",
    ],
    h1: "Security policy",
    breadcrumbName: "Security Policy",
    geoSummary:
      "heartlandlasvegas.com · North Las Vegas real estate buyer site",
    aeoFaqs: [],
  },
} as const satisfies Record<string, HeartlandPageSeoEntry>;

export type HeartlandSeoPath = keyof typeof heartlandPageSeo;

export function getHeartlandPageSeo(path: string): HeartlandPageSeoEntry {
  const entry = heartlandPageSeo[path as HeartlandSeoPath];
  if (!entry) {
    throw new Error(`Missing heartlandPageSeo entry for path: ${path}`);
  }
  return entry;
}

export function heartlandPageMetadata(path: HeartlandSeoPath): Metadata {
  const seo = heartlandPageSeo[path];
  return pageMetadata({
    path: seo.path,
    title: seo.title,
    description: seo.description,
    keywords: [...seo.keywords],
  });
}

export function slugifyHeading(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}
