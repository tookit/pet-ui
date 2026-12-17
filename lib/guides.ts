import type { FaqItem } from "@/lib/seo";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GuideRelatedLink {
  label: string;
  description: string;
  href: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  description: string;
  category: "Aquarium Sourcing" | "Pet Products" | "OEM & Compliance";
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  quickAnswer: string;
  sections: GuideSection[];
  faqs: FaqItem[];
  relatedLinks: GuideRelatedLink[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "wholesale-aquarium-supplies-china-sourcing-guide",
    title: "How to Source Wholesale Aquarium Supplies from China (2026 Buyer Guide)",
    description:
      "Practical B2B guide to sourcing wholesale aquarium supplies from China: MOQ tiers, FOB Shenzhen vs. Shantou, CE/RoHS compliance, and breakage-free export packing.",
    category: "Aquarium Sourcing",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingTime: "6 min read",
    quickAnswer:
      "Direct factory sourcing for wholesale aquarium supplies in China typically requires an MOQ of 50–200 pcs for standard stock SKUs and 500+ pcs for custom OEM packaging or tooling. Always verify CE/RoHS/IP68 documentation for electrical gear, quote on FOB Shenzhen or FOB Shantou terms, and confirm drop-tested master carton specs before booking FCL/LCL freight.",
    sections: [
      {
        heading: "1. Standard Wholesale vs. OEM Order Tiers",
        paragraphs: [
          "Most pet store chains and regional distributors split their purchasing between fast-moving stock SKUs and private-label hero items. Understanding factory tier thresholds prevents overcommitting capital on initial test orders.",
        ],
        table: {
          headers: ["Order Type", "Typical MOQ", "Sample Lead Time", "Bulk Lead Time", "Customization"],
          rows: [
            ["Standard Stock Wholesale", "50–200 pcs / SKU", "3–7 days", "15–25 days", "Neutral or factory packaging"],
            ["Private Label (Logo + Box)", "300–500 pcs / SKU", "10–15 days", "25–35 days", "Logo print, color box, manual"],
            ["Custom OEM Tooling", "500–1,000+ pcs", "20–30 days", "35–45 days", "Exclusive mold, PMS colors"],
          ],
        },
      },
      {
        heading: "2. FOB Shenzhen vs. FOB Shantou for Aquarium Freight",
        paragraphs: [
          "Eastern Guangdong (Shantou) is a major manufacturing hub for aquarium pumps, bio-filters, LED lighting, and molded tank accessories. Depending on your forwarder and container volume, shipments typically depart via Shantou feeder port or direct mainline vessels out of Shenzhen (Yantian / Shekou).",
        ],
        bullets: [
          "LCL consolidations: FOB Shenzhen generally offers more weekly sailings to US, EU, and Australian ports.",
          "Full container loads (20GP / 40HQ): Loading directly at the Shantou factory avoids intermediate warehouse handling and reduces glass/acrylic transit risk.",
          "Mixed-SKU pallets: Consolidate filters, artificial plants, and substrates in one container to hit volume pricing without overstocking a single SKU.",
        ],
      },
      {
        heading: "3. Compliance & Breakage Control Checklist",
        paragraphs: [
          "Customs holds and transit breakage are the two fastest ways to erode wholesale margins. Before confirming a proforma invoice, request product-level compliance and packaging details.",
        ],
        bullets: [
          "Electrical gear (pumps, heaters, LED lights): Confirm voltage/plug compatibility (110V US, 230V EU/UK/AU) and CE / RoHS test reports.",
          "Glass & acrylic tanks: Require EPE foam corner guards, double-wall corrugated master cartons, and ISTA-style drop testing.",
          "ISO 9001 quality control: Verify inline and pre-shipment QC inspection reports before balance T/T payment.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the minimum order quantity for wholesale aquarium supplies?",
        answer:
          "At Petpallets, standard wholesale SKUs typically start at 50–200 pcs per item, with tiered unit pricing that drops at higher quantities. Sample orders of 1–5 pcs are available prior to bulk commitment.",
      },
      {
        question: "Can I mix multiple aquarium SKUs in one container?",
        answer:
          "Yes. Retailers and distributors regularly combine filters, LED lights, decor, and accessories into a single LCL or FCL shipment under FOB Shenzhen or FOB Shantou terms.",
      },
      {
        question: "Do aquarium pumps and lights include CE and RoHS certificates?",
        answer:
          "Our facility is ISO 9001 certified, and product-level CE and RoHS test reports are provided on request per SKU.",
      },
    ],
    relatedLinks: [
      {
        label: "Browse Aquarium Wholesale Catalogue",
        description: "330+ active aquarium SKUs with MOQ tiers and export specs.",
        href: "/aquarium",
      },
      {
        label: "Explore OEM / ODM Services",
        description: "Custom branding, color boxes, and exclusive tooling.",
        href: "/oem",
      },
      {
        label: "Request a Wholesale Quote",
        description: "Send your SKU list or target specs for a 24-hour FOB quote.",
        href: "/contact",
      },
    ],
  },
  {
    slug: "aquarium-filtration-led-lighting-wholesale-specs-guide",
    title: "Aquarium Filters & LED Lighting: Key Wholesale Specs Retailers Check",
    description:
      "B2B spec comparison for wholesale aquarium filters (flow rate, media layers, noise) and LED lighting (IP68 waterproofing, Kelvin, power drivers).",
    category: "Aquarium Sourcing",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingTime: "5 min read",
    quickAnswer:
      "When stocking wholesale aquarium filters and LED lights, match filter flow rate (300–1,000+ L/H) to tank volume (4–6x turnover/hour) and prioritize multi-stage mechanical + biological media. For LED lights, require IP67/IP68 moisture protection, 6500K–10000K spectrum options for planted or marine tanks, and regional UL/CE power adapters.",
    sections: [
      {
        heading: "1. Selecting Wholesale Aquarium Filters by Tank Size",
        paragraphs: [
          "Retailers experience the highest return rates when customers buy undersized or noisy filters. Specifying clear flow-rate tiers on your shelf packaging cuts returns and increases repeat wholesale velocity.",
        ],
        table: {
          headers: ["Filter Tier", "Flow Rate", "Recommended Tank", "Key Selling Points"],
          rows: [
            ["Compact Internal / Bio Filter", "300–450 L/H", "20–60 L (5–15 gal)", "4-layer filtration, adjustable flow, quiet impeller"],
            ["Hang-On-Back (HOB) Filter", "450–800 L/H", "60–150 L (15–40 gal)", "Easy cartridge replacement, surface skimmer"],
            ["External Canister Filter", "800–1,500+ L/H", "150–400+ L (40–100+ gal)", "Large biological media capacity, modular trays"],
          ],
        },
      },
      {
        heading: "2. LED Aquarium Lighting Specs That Drive Retail Margin",
        paragraphs: [
          "Full-spectrum and programmable LED bars outperform basic white-only strips in both margin and customer satisfaction. When evaluating factory samples, check thermal dissipation and waterproofing first.",
        ],
        bullets: [
          "Waterproofing: Submersible ambience lamps require true IP68 sealing; overhead brackets should be at least IP65 splash-resistant.",
          "Color temperature: 6500K–7500K suits freshwater planted tanks; 10000K+ actinic blue blends serve marine and cichlid setups.",
          "Power supply: Confirm external low-voltage DC drivers (12V/24V) with regional plug options (US, EU, UK, AU) for safer retail compliance.",
        ],
      },
    ],
    faqs: [
      {
        question: "What flow rate is best for fast-moving retail aquarium filters?",
        answer:
          "300 L/H to 450 L/H adjustable bio-clear filters (such as 4-layer internal models) are the highest-volume retail SKUs because they fit standard 5 to 20 gallon starter tanks.",
      },
      {
        question: "Can Petpallets supply regional plugs for US, UK, EU, and Australia?",
        answer:
          "Yes. All electrical aquarium equipment can be configured with US, UK, EU, or AU plugs and matching voltage specifications on wholesale and OEM orders.",
      },
    ],
    relatedLinks: [
      {
        label: "Aquarium Filters Catalogue",
        description: "Compare bio-clear filters, sponge filters, and flow-rate tiers.",
        href: "/aquarium?category=aquarium-filters",
      },
      {
        label: "Aquarium Lighting Catalogue",
        description: "Submersible LED lamps and full-spectrum tank lighting.",
        href: "/aquarium?category=aquarium-lighting",
      },
    ],
  },
  {
    slug: "wholesale-pet-beds-toys-oem-manufacturing-guide",
    title: "Wholesale Pet Beds & Dog Toys: Material, Packing & OEM Cost Guide",
    description:
      "How pet retailers and brand owners source wholesale dog beds and pet toys from China: fabric grades, vacuum compression packing, and EN 71 safety.",
    category: "Pet Products",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingTime: "5 min read",
    quickAnswer:
      "For wholesale pet beds and toys, landed cost is driven as much by carton CBM as unit factory price. Vacuum-compressed or roll-packed pet beds reduce ocean freight volume by 40–60% per container. Pair waterproof Oxford bases with removable washable covers, and verify AZO-free dyes and EN 71 / REACH safety standards for EU and US retail.",
    sections: [
      {
        heading: "1. Pet Bed Materials & Freight Optimization",
        paragraphs: [
          "Bulky pet beds quickly eat up container cubic meters if shipped uncompressed. Choosing the right outer fabric and compression method directly determines your landed unit cost.",
        ],
        table: {
          headers: ["Material / Construction", "Best Retail Positioning", "Packing Method", "Typical Freight Impact"],
          rows: [
            ["Oxford Cloth + PP Cotton", "Durable everyday / outdoor", "Vacuum compressed", "45–60% CBM reduction"],
            ["Plush / Faux Fur Donut", "Cozy indoor calming beds", "Vacuum compressed", "40–55% CBM reduction"],
            ["Orthopedic Memory Foam", "Premium / senior dogs", "Roll-packed in box", "35–50% CBM reduction"],
          ],
        },
      },
      {
        heading: "2. Dog Toys & Grooming Tools: Quality Checks",
        paragraphs: [
          "Interactive chew toys, squeaky plush toys, and grooming tools carry strong retail markups when stitching and polymer durability are consistent across batches.",
        ],
        bullets: [
          "TPR / natural rubber chew toys: Check Shore A hardness and odor-free food-grade compound specs.",
          "Squeaky plush & air-cushion toys: Specify reinforced seam stitching and puncture-resistant internal squeakers.",
          "Safety & labeling: Request AZO-free dye compliance, EN 71 / REACH testing where required, and retail-ready hangtags or barcodes.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does vacuum compression damage memory foam or PP cotton pet beds?",
        answer:
          "No, provided the foam density and PP cotton resilience meet export standards. Compressed beds recover their full loft within 24–48 hours of unpacking.",
      },
      {
        question: "Can I add custom woven labels and retail hangtags to pet beds and toys?",
        answer:
          "Yes. Our in-house cut-and-sew and packaging teams support custom woven labels, embroidered logos, printed hangtags, and retail-ready color boxes.",
      },
    ],
    relatedLinks: [
      {
        label: "Browse Pet Products Wholesale",
        description: "950+ SKUs across beds, toys, grooming tools, feeders, and carriers.",
        href: "/pet",
      },
      {
        label: "Custom OEM / Private Label",
        description: "Textiles, plastics, and retail packaging under one roof.",
        href: "/oem",
      },
    ],
  },
  {
    slug: "oem-private-label-pet-aquarium-products-moq-cost-guide",
    title: "OEM & Private Label Pet Products: MOQ, Tooling & Lead Time Explained",
    description:
      "Step-by-step breakdown of OEM/ODM manufacturing for pet and aquarium brands: MOQ tiers, mold ownership, 20–30 day sampling, and QC.",
    category: "OEM & Compliance",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingTime: "5 min read",
    quickAnswer:
      "Launching a private-label pet or aquarium line does not always require custom molds. Existing factory SKUs can be rebranded with custom logos, PMS colors, and retail packaging starting around 300–500 pcs, while exclusive OEM injection-molded designs start at 500+ pcs with a 20–30 day sampling cycle.",
    sections: [
      {
        heading: "1. Three Levels of Pet & Aquarium Private Labeling",
        paragraphs: [
          "Choosing the right customization tier helps new and growing brands launch faster before investing in dedicated steel molds.",
        ],
        table: {
          headers: ["Tier", "What Changes", "Typical MOQ", "Upfront Tooling Cost"],
          rows: [
            ["Level 1: Branded Packaging", "Your logo, color box, manual, barcode", "200–500 pcs", "None (printing plate only)"],
            ["Level 2: Color & Material", "Custom PMS colors, fabric/finish swap", "500 pcs", "None or minimal"],
            ["Level 3: Custom ODM/OEM Mold", "Exclusive industrial design & tooling", "500–1,000+ pcs", "Quoted per mold complexity"],
          ],
        },
      },
      {
        heading: "2. From Brief to Export: Standard 5-Step Workflow",
        paragraphs: [
          "At Petpallets' 20,000 m² ISO 9001 facility in Shantou, plastics, electronics, textiles, and packaging are handled under one roof to keep handoffs tight.",
        ],
        bullets: [
          "Brief & feasibility (48 hours): Share reference samples, sketches, or target price.",
          "2D/3D renders & physical samples (20–30 days): Validate fit, function, and retail presentation.",
          "Pre-production approval & inline QC: Golden sample sign-off before mass production; third-party inspections welcome.",
          "Export & documentation: Custom cartons, CE/RoHS/REACH files, and FCL/LCL shipping via FOB Shenzhen or Shantou.",
        ],
      },
    ],
    faqs: [
      {
        question: "Who owns the custom mold if we develop an exclusive OEM product?",
        answer:
          "Custom molds funded by the buyer remain exclusive to your brand, with mold ownership and exclusivity terms documented in the OEM agreement.",
      },
      {
        question: "How fast can I get a feasibility quote and MOQ confirmation?",
        answer:
          "Our engineering and sales team confirms feasibility, estimated unit pricing, and MOQ within 48 hours of receiving your spec sheet or reference photos.",
      },
    ],
    relatedLinks: [
      {
        label: "View Full OEM / ODM Capabilities",
        description: "Plastics, electronics, textiles, metal hardware, and packaging.",
        href: "/oem",
      },
      {
        label: "Contact Our Sourcing Team",
        description: "Send your brief or reference SKU for a 48-hour feasibility check.",
        href: "/contact",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
