import type { HeartlandSeoPath } from "@/lib/heartland-page-seo";
import { sisterLinks } from "@/lib/heartland-site";

export type InternalLinkItem = {
  href: string;
  label: string;
  /** Short context for crawlers and users (AEO-friendly). */
  blurb: string;
};

/**
 * Hub-and-spoke internal links — descriptive anchors for SEO + crawl paths.
 * Shown on every content page (see HeartlandInternalLinks).
 */
export const heartlandInternalLinks: Record<
  HeartlandSeoPath,
  InternalLinkItem[]
> = {
  "/": [
    {
      href: "/floor-plans",
      label: "Heartland Cottages floor plans (1550, 1700, 1865)",
      blurb: "Compare plan sizes before you tour models.",
    },
    {
      href: "/listings",
      label: "MLS homes for sale near Heartland Cottages",
      blurb: "Parallel resale search in North Las Vegas.",
    },
    {
      href: "/model-home-tours",
      label: "Heartland Cottages model home tours",
      blurb: "Book a showing with buyer representation.",
    },
    {
      href: "/faq",
      label: "Heartland Cottages FAQ",
      blurb: "Plans, schools, builder registration, and fees.",
    },
  ],
  "/listings": [
    {
      href: "/floor-plans",
      label: "Compare Cottages floor plans",
      blurb: "Match MLS results to 1550, 1700, or 1865 layouts.",
    },
    {
      href: "/buyers",
      label: "Heartland buyer guide",
      blurb: "Financing, inspections, and closing steps.",
    },
    {
      href: "/contact",
      label: "Contact Dr. Jan Duffy",
      blurb: "Start MLS alerts for Tule Springs.",
    },
  ],
  "/floor-plans": [
    {
      href: "/model-home-tours",
      label: "Tour Heartland Cottages models",
      blurb: "Walk the plans you shortlist.",
    },
    {
      href: "/new-construction",
      label: "Your agent and the D.R. Horton builder",
      blurb: "Why register representation on visit one.",
    },
    {
      href: "/listings",
      label: "Search resale near Heartland Cottages",
      blurb: "Benchmark new build against MLS comps.",
    },
  ],
  "/model-home-tours": [
    {
      href: "/floor-plans",
      label: "1550, 1700, 1865 plan facts",
      blurb: "Read specs before the model walk-through.",
    },
    {
      href: "/new-construction",
      label: "Builder sales vs buyer agent",
      blurb: "Registration and contract review.",
    },
    {
      href: "/contact",
      label: "Book a Heartland showing",
      blurb: "Calendly showing and consultation links.",
    },
  ],
  "/new-construction": [
    {
      href: "/buyers",
      label: "Six-step Heartland buyer path",
      blurb: "From plan pick to closing.",
    },
    {
      href: "/floor-plans",
      label: "Heartland Cottages floor plans",
      blurb: "Plan comparison for North Las Vegas buyers.",
    },
    {
      href: "/faq",
      label: "New-construction FAQ",
      blurb: "Agent fees and builder registration.",
    },
  ],
  "/tule-springs-area-guide": [
    {
      href: "/schools",
      label: "Schools near Heartland Cottages",
      blurb: "CCSD locator by exact address.",
    },
    {
      href: "/listings",
      label: "Homes for sale in Tule Springs corridor",
      blurb: "MLS inventory with Dr. Jan Duffy.",
    },
    {
      href: "/floor-plans",
      label: "Heartland Cottages plans",
      blurb: "New homes in the Tule Springs area.",
    },
  ],
  "/schools": [
    {
      href: "/tule-springs-area-guide",
      label: "Tule Springs area guide",
      blurb: "Parks and commute context.",
    },
    {
      href: "/buyers",
      label: "Heartland buyer guide",
      blurb: "Offer timing and inspection steps.",
    },
    {
      href: "/faq",
      label: "School assignment FAQ",
      blurb: "Verify CCSD by street address.",
    },
  ],
  "/buyers": [
    {
      href: "/floor-plans",
      label: "Pick a Cottages floor plan",
      blurb: "First step in the buyer checklist.",
    },
    {
      href: "/model-home-tours",
      label: "Schedule model tours",
      blurb: "Tour with your agent registered.",
    },
    {
      href: "/listings",
      label: "MLS backup search",
      blurb: "Compare new build to resale.",
    },
  ],
  "/home-valuation": [
    {
      href: "/listings",
      label: "Homes for sale near Heartland",
      blurb: "Market context for North Las Vegas.",
    },
    {
      href: "/contact",
      label: "Request listing consult",
      blurb: "Sell or upsize near Tule Springs.",
    },
    {
      href: "/about",
      label: "About Dr. Jan Duffy",
      blurb: "Listing and buyer representation.",
    },
  ],
  "/faq": [
    {
      href: "/floor-plans",
      label: "Heartland Cottages floor plans",
      blurb: "Plan sizes and bedroom counts.",
    },
    {
      href: "/model-home-tours",
      label: "Model tour booking",
      blurb: "Sales office location and hours.",
    },
    {
      href: "/new-construction",
      label: "Buyer agent at D.R. Horton",
      blurb: "Who represents you at the builder.",
    },
  ],
  "/about": [
    {
      href: "/contact",
      label: "Contact Dr. Jan Duffy",
      blurb: "Message and Calendly scheduling.",
    },
    {
      href: "/buyers",
      label: "How Dr. Jan Duffy runs a Heartland search",
      blurb: "Buyer process overview.",
    },
    {
      href: "/listings",
      label: "Search homes with Dr. Jan Duffy",
      blurb: "RealScout MLS feed.",
    },
  ],
  "/contact": [
    {
      href: "/model-home-tours",
      label: "Book a Heartland showing",
      blurb: "Private model tour path.",
    },
    {
      href: "/faq",
      label: "FAQ before you message",
      blurb: "Common Heartland questions answered.",
    },
    {
      href: "/about",
      label: "Dr. Jan Duffy credentials",
      blurb: "License and brokerage NAP.",
    },
  ],
  "/security-policy": [
    {
      href: "/contact",
      label: "Contact for security reports",
      blurb: "Responsible disclosure channel.",
    },
    {
      href: "/",
      label: "Heartland Cottages home search",
      blurb: "Return to buyer-focused pages.",
    },
  ],
};

export const heartlandPartnerLinks = [
  ...sisterLinks.map((link) => ({
    href: link.href,
    label: link.label,
    blurb: "Independent Tule Springs neighborhood resource.",
    external: true as const,
  })),
  {
    href: "https://www.drhorton.com/nevada/las-vegas/north-las-vegas/heartland-cottages-at-tule-springs",
    label: "D.R. Horton Heartland Cottages (builder site)",
    blurb:
      "Official community page for models and inventory — verify hours before you drive.",
    external: true as const,
  },
] as const;

export function getHeartlandInternalLinks(path: HeartlandSeoPath) {
  return heartlandInternalLinks[path];
}
