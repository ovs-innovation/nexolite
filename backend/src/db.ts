import fs from "fs";
import path from "path";

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  industry: "Commercial" | "Regional & Business" | "All Aircraft";
  image: string;
  images: string[];
  shortDescription: string;
  description: string;
  priceRange: string;
  moq: string;
  leadTime: string;
  inStock: boolean;
  published: boolean;
  featured: boolean;
  specs: { label: string; value: string }[];
  applications: string[];
  technicalDocuments?: { name: string; url: string }[];
}

export interface CategoryInfo {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface Enquiry {
  id: string;
  type: "product" | "contact";
  name: string;
  company: string;
  email: string;
  phone: string;
  productId?: string;
  productName?: string;
  quantity: string;
  message: string;
  internalNotes: string;
  status: "New" | "In Review" | "Quoted" | "Closed";
  createdAt: string;
}

export interface BrandSettings {
  companyName: string;
  contactPerson?: string;
  lightLogoUrl: string;
  darkLogoUrl: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  whatsapp: string;
  address: string;
  registeredAddress: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  highlight: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  active: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  readTime: string;
  published: boolean;
  createdAt: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  requirements: string[];
  published: boolean;
  createdAt: string;
}

export interface CareerPageSettings {
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  heroImage: string;
}

export interface AboutPageSettings {
  heroBadgePrefix: string;
  heroTitle: string;
  heroHighlight: string;
  heroSuffix: string;
  heroSubtitle: string;
  heroBullets: string[];
  heroImage: string;
  heroCardEyebrow: string;
  heroCardTitle: string;
  metrics: {
    value: number;
    suffix: string;
    decimals: number;
    label: string;
  }[];
  storyPrimaryImage: string;
  storySecondaryImage: string;
  storyBadgeTitle: string;
  storyBadgeDesc: string;
  storyEyebrow: string;
  storyHeading: string;
  pillars: {
    id: string;
    label: string;
    heading: string;
    body: string;
    bullets: string[];
  }[];
  certEyebrow: string;
  certHeading: string;
  certSubtitle: string;
  certificates: {
    code: string;
    title: string;
    desc: string;
    image?: string;
  }[];
  benefitsEyebrow: string;
  benefitsHeading: string;
  benefits: {
    title: string;
    desc: string;
  }[];
  timelineEyebrow: string;
  timelineHeading: string;
  milestones: {
    year: string;
    badge: string;
    title: string;
    desc: string;
  }[];
  divisionsEyebrow: string;
  divisionsHeading: string;
  divisions: {
    title: string;
    eyebrow: string;
    desc: string;
    image: string;
    href: string;
  }[];
  workflowEyebrow: string;
  workflowHeading: string;
  workflowSteps: {
    step: string;
    title: string;
    desc: string;
  }[];
  ctaHeading: string;
  ctaSubtitle: string;
  ctaBannerImage: string;
}

export interface ContactPageSettings {
  heroBadge: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroBadges: string[];
  officeHoursText: string;
  formEyebrow: string;
  formHeading: string;
  highlights: {
    title: string;
    desc: string;
  }[];
  faqEyebrow: string;
  faqHeading: string;
  faqs: {
    q: string;
    a: string;
  }[];
}

export interface DistributorItem {
  id: string;
  name: string;
  logoUrl?: string;
  active: boolean;
}

export interface DistributorSettings {
  headingPrefix: string;
  headingHighlight: string;
  items: DistributorItem[];
}

export interface HomeSectionsSettings {
  achievementsPrefix: string;
  achievementsHighlight: string;
  achievements: {
    target: number;
    suffix: string;
    label: string;
  }[];
  testimonialsPrefix: string;
  testimonialsHighlight: string;
  testimonialsBackgroundImage: string;
  testimonials: {
    name: string;
    company: string;
    quote: string;
  }[];
}

export interface UserAccount {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  passwordHash?: string;
  role: "user";
  createdAt: string;
}

export interface OtpRecord {
  email: string;
  purpose: "login" | "register";
  codeHash: string;
  expiresAt: number;
  attempts: number;
}

export type PartnerType = "Distributorship" | "Dealership";

export interface PartnershipApplication {
  id: string;
  name: string;
  address: string;
  mobile: string;
  partnerType: PartnerType;
  email?: string;
  notes?: string;
  status: "new" | "reviewed" | "approved" | "rejected";
  createdAt: string;
}

export interface RegisteredPartner {
  id: string;
  name: string;
  partnerType: PartnerType;
  address?: string;
  mobile?: string;
  createdAt: string;
}

export interface DatabaseSchema {
  brand: BrandSettings;
  categories: CategoryInfo[];
  brands: string[];
  heroSlides: HeroSlide[];
  blogs: BlogPost[];
  careers: JobOpening[];
  careerPage: CareerPageSettings;
  aboutPage?: AboutPageSettings;
  contactPage?: ContactPageSettings;
  distributors?: DistributorSettings;
  homeSections?: HomeSectionsSettings;
  users?: UserAccount[];
  otpCodes?: OtpRecord[];
  partnershipApplications?: PartnershipApplication[];
  registeredPartners?: RegisteredPartner[];
  products: Product[];
  enquiries: Enquiry[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    title: "Global leaders in modern aerospace",
    highlight: "quality",
    subtitle:
      "Certified aircraft spares, aerospace consumables, and precision MRO solutions with full FAA 8130-3 & EASA Form 1 traceability.",
    ctaText: "See our Products",
    ctaLink: "/products",
    image: "/images/hero-aviation.jpg",
    active: true,
  },
  {
    id: "slide-2",
    title: "A collaborative and challenging",
    highlight: "workplace",
    subtitle:
      "At NEXOLITE we leave no stone unturned for our people to learn, grow, and deliver excellence for every airline and MRO partner.",
    ctaText: "See our Products",
    ctaLink: "/about",
    image: "/images/company-intro.jpg",
    active: true,
  },
  {
    id: "slide-3",
    title: "Proficient in handling temperature controlled",
    highlight: "shipments",
    subtitle:
      "Sealants, turbine lubricants, and shelf-life sensitive consumables dispatched from Sonipat & New Delhi with controlled logistics.",
    ctaText: "See our Products",
    ctaLink: "/#products-section",
    image: "/images/why-choose.jpg",
    active: true,
  },
];

export const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: "blog-faa-easa-traceability",
    slug: "understanding-faa-8130-3-and-easa-form-1-traceability",
    title: "Understanding FAA 8130-3 & EASA Form 1 Traceability in MRO Procurement",
    category: "Compliance & Quality",
    excerpt:
      "Why dual-release airworthiness tags and back-to-birth documentation matter when sourcing engine spares and rotables.",
    content:
      "In commercial aviation maintenance, receiving inspection teams require unambiguous proof of airworthiness before any component enters serviceable stores.\n\nFAA Form 8130-3 and EASA Form 1 serve as the primary Authorized Release Certificates verifying that a part was manufactured, inspected, or overhauled by an approved organization.\n\nAt NEXOLITE, every rotable and consumable batch is pre-screened for tag clarity, condition code accuracy (NE, OH, SV), and shelf-life remaining before dispatch from our Sonipat and New Delhi hubs.",
    image: "/images/hero-aviation.jpg",
    author: "NEXOLITE Quality Desk",
    readTime: "4 min read",
    published: true,
    createdAt: "2026-12-01",
  },
  {
    id: "blog-aerospace-sealants-storage",
    slug: "best-practices-aerospace-sealants-and-turbine-oil-storage",
    title: "Best Practices for Aerospace Sealants & Synthetic Turbine Oil Storage",
    category: "Consumables Guide",
    excerpt:
      "How proper temperature control, lot tracking, and FIFO rotation prevent premature shelf-life expiry in aircraft hangars.",
    content:
      "Polysulfide fuel-tank sealants and synthetic ester turbine lubricants are sensitive to temperature swings and moisture ingress.\n\nMaintaining FIFO (First-In, First-Out) inventory rotation, monitoring batch manufacture dates, and storing Semkit cartridges within OEM-specified thermal limits ensures full application life on the hangar floor.\n\nOur Sonipat division tracks batch expiry dates proactively so MRO teams always receive fresh stock with maximum remaining shelf life.",
    image: "/images/cat-aviation.jpg",
    author: "NEXOLITE Engineering Team",
    readTime: "3 min read",
    published: true,
    createdAt: "2026-12-04",
  },
  {
    id: "blog-aog-dispatch-readiness",
    slug: "reducing-aircraft-downtime-with-24-7-aog-parts-readiness",
    title: "Reducing Aircraft Downtime with 24/7 AOG Parts Readiness",
    category: "AOG Logistics",
    excerpt:
      "How consolidated multi-SKU sourcing and ATA Spec 300 packaging accelerate urgent line-maintenance turnarounds.",
    content:
      "When an aircraft is grounded (AOG), sourcing brakes, actuators, sensors, and sealants from multiple disconnected vendors creates costly delays.\n\nConsolidating consumables and line-maintenance spares through a single partner equipped with ATA Spec 300 / ESD-safe packaging and dedicated 24/7 dispatch cuts procurement turnaround significantly.\n\nContact NEXOLITE's AOG desk anytime via our Quote Basket or direct WhatsApp line for immediate stock confirmation.",
    image: "/images/company-intro.jpg",
    author: "NEXOLITE AOG Operations",
    readTime: "3 min read",
    published: true,
    createdAt: "2026-12-07",
  },
];

export const DEFAULT_CAREER_PAGE: CareerPageSettings = {
  badge: "Careers at NEXOLITE",
  title: "Build the Future of",
  highlight: "Aerospace & Industrial Supply.",
  subtitle:
    "Join our Sonipat and New Delhi teams. We are looking for detail-oriented professionals in aviation procurement, QA traceability, and AOG logistics.",
  heroImage: "/images/company-intro.jpg",
};

export const DEFAULT_ABOUT_PAGE: AboutPageSettings = {
  heroBadgePrefix: "About NEXOLITE",
  heroTitle: "Engineering Traceability for",
  heroHighlight: "Flight-Critical",
  heroSuffix: "Supply.",
  heroSubtitle:
    "supplies certified aircraft engine spares, landing gear assemblies, hydraulic actuators, structural fasteners, and avionics rotables to commercial airlines and Part-145 MRO hangars.",
  heroBullets: [
    "FAA 8130-3 & EASA Form 1 dual-release traceability",
    "24/7 AOG dispatch from Sonipat & New Delhi hubs",
    "Direct B2B commercial quotes with verified lead times",
  ],
  heroImage: "/images/hero-aviation.jpg",
  heroCardEyebrow: "MRO & Fleet Partner",
  heroCardTitle: "Airbus • Boeing • CFM56 / LEAP",
  metrics: [
    {
      value: 12500,
      suffix: "+",
      decimals: 0,
      label: "Line & Base Maintenance SKUs",
    },
    {
      value: 99.4,
      suffix: "%",
      decimals: 1,
      label: "On-Time B2B Dispatch Accuracy",
    },
    {
      value: 24,
      suffix: "/7",
      decimals: 0,
      label: "Dedicated AOG Support Desk",
    },
    {
      value: 100,
      suffix: "%",
      decimals: 0,
      label: "Verified Tag & Trace Compliance",
    },
  ],
  storyPrimaryImage: "/images/company-intro.jpg",
  storySecondaryImage: "/images/industry-aviation.jpg",
  storyBadgeTitle: "Dual-Release Ready",
  storyBadgeDesc:
    "Every shipment paired with verified paperwork for Part-145 receiving inspection.",
  storyEyebrow: "Who We Are",
  storyHeading: "Built for Aviation Procurement & Hangar Reliability",
  pillars: [
    {
      id: "mission",
      label: "Our Mission",
      heading: "Zero-Compromise Readiness for Commercial Fleets & MROs",
      body: "Grounded aircraft cost operators thousands every hour. NEXOLITE bridges the gap between certified OEM stockists and active Part-145 maintenance hangars—delivering verified airframe, engine, and avionics rotables with transparent lead times.",
      bullets: [
        "Single-point sourcing across engine, landing gear, hydraulics & avionics",
        "Direct B2B commercial quoting tailored to maintenance schedules",
        "Consistent inventory readiness from our Sonipat & New Delhi hubs",
      ],
    },
    {
      id: "quality",
      label: "Quality & Traceability",
      heading: "Full Paperwork Traceability on Every Release",
      body: "Every serviceable, new, or overhauled component shipped by NEXOLITE undergoes strict incoming documentation review, part-number verification, and physical condition inspection before entering dispatch.",
      bullets: [
        "FAA 8130-3 & EASA Form 1 dual-release tags where applicable",
        "OEM Certificate of Conformance (CoC) & back-to-birth trace archives",
        "Batch-controlled shelf-life and ESD-safe packaging compliance",
      ],
    },
    {
      id: "aog",
      label: "AOG Logistics",
      heading: "24/7 AOG Desk Built for Urgent Turnarounds",
      body: "When an Aircraft-on-Ground situation hits, standard procurement cycles are too slow. Our dedicated AOG desk coordinates rapid warehouse picking, customs-ready documentation, and priority courier routing worldwide.",
      bullets: [
        "Rapid quote turnaround within hours for urgent AOG requests",
        "ATA Spec 300 & shock-protected packaging for sensitive rotables",
        "Dedicated WhatsApp, phone, and email escalation channels",
      ],
    },
  ],
  certEyebrow: "Certifications & Traceability",
  certHeading: "Audit-Ready Quality Standards",
  certSubtitle:
    "Built for Part-145 receiving inspections with transparent paperwork and batch verification on every shipment.",
  certificates: [
    {
      code: "FAA 8130-3",
      title: "Authorized Release Certificate",
      desc: "Dual-release airworthiness approval tags provided for eligible rotable, engine, and avionics spares.",
    },
    {
      code: "EASA FORM 1",
      title: "European Aviation Traceability",
      desc: "Full receiving-inspection paperwork matching Part-145 maintenance organization audit requirements.",
    },
    {
      code: "AS9120 / ISO",
      title: "Quality Management Alignment",
      desc: "Structured lot tracking, shelf-life monitoring, and climate-controlled storage for aviation consumables.",
    },
    {
      code: "OEM CoC",
      title: "Back-to-Birth Documentation",
      desc: "Manufacturer Certificates of Conformance and non-incident statements archived for every batch.",
    },
  ],
  benefitsEyebrow: "Why Buy From NEXOLITE",
  benefitsHeading: "Designed for Modern Aerospace & Fleet Procurement",
  benefits: [
    {
      title: "Verified Airworthiness Trace",
      desc: "Every part and consumable ships with checked release tags, lot numbers, and shelf-life clarity.",
    },
    {
      title: "24/7 Priority AOG Dispatch",
      desc: "Urgent line-maintenance requests receive immediate picking and same-day courier coordination.",
    },
    {
      title: "Direct B2B Volume Pricing",
      desc: "Transparent commercial quotes tailored to fleet contracts, MRO checks, and recurring orders.",
    },
    {
      title: "One-Step Multi-SKU Sourcing",
      desc: "Consolidate engine spares, brakes, sealants, and fasteners under a single accountable vendor.",
    },
    {
      title: "ATA Spec 300 & ESD Packing",
      desc: "Shock-protected, moisture-sealed, and static-safe packaging engineered for sensitive rotables.",
    },
    {
      title: "Reliable Hub Fulfillment",
      desc: "Fast regional and international shipping from our Sonipat Parts Division and New Delhi office.",
    },
  ],
  timelineEyebrow: "Our Journey",
  timelineHeading: "How NEXOLITE Grew Into a Trusted Supply Partner",
  milestones: [
    {
      year: "2020",
      badge: "Foundation",
      title: "Incorporated in New Delhi",
      desc: "Established TRUOMEGA AVIATION (INDIA) PRIVATE LIMITED with a focus on dependable aviation consumables and B2B procurement.",
    },
    {
      year: "2022",
      badge: "Expansion",
      title: "Sonipat Parts & Tapes Division",
      desc: "Launched our dedicated Sonipat, Haryana warehouse and automotive/aviation tapes division to scale stocked inventory and dispatch speed.",
    },
    {
      year: "2024",
      badge: "Traceability",
      title: "Expanded Rotables & Dual-Release Line",
      desc: "Added certified turbine spares, carbon brake assemblies, hydraulic actuators, and FAA 8130-3 / EASA Form 1 verified sourcing.",
    },
    {
      year: "2026",
      badge: "Digital Platform",
      title: "NEXOLITE B2B Quote & AOG Desk",
      desc: "Rolled out our unified digital catalog and 24/7 rapid RFQ platform serving 150+ airline, MRO, and industrial fleet teams.",
    },
  ],
  divisionsEyebrow: "Core Inventory Divisions",
  divisionsHeading: "What We Supply Across the Airframe",
  divisions: [
    {
      title: "Engine & Propulsion Spares",
      eyebrow: "CFM56 / LEAP / GE / PW",
      desc: "High-pressure turbine blades, fuel nozzles, igniters, and APU starter assemblies.",
      image: "/images/prod-turbine-blade.jpg",
      href: "/products?category=Engine%20%26%20Propulsion%20Parts",
    },
    {
      title: "Landing Gear & Brakes",
      eyebrow: "AIRBUS & BOEING FLEETS",
      desc: "Carbon multi-disc brake stacks, torque links, wheel bearings, and retraction actuators.",
      image: "/images/prod-carbon-brake.jpg",
      href: "/products?category=Landing%20Gear%20%26%20Brakes",
    },
    {
      title: "Hydraulics & Actuation",
      eyebrow: "3000–5000 PSI SYSTEMS",
      desc: "Axial piston hydraulic actuators, servo valves, reservoirs, and high-pressure manifolds.",
      image: "/images/prod-hydraulic-actuator.jpg",
      href: "/products?category=Hydraulics%20%26%20Actuators",
    },
    {
      title: "Avionics & Fasteners",
      eyebrow: "SENSORS & STRUCTURAL",
      desc: "Heated pitot-static probes, air data modules, and NAS/MS titanium structural fasteners.",
      image: "/images/prod-pitot-probe.jpg",
      href: "/products?category=Avionics%20%26%20Sensors",
    },
  ],
  workflowEyebrow: "Procurement Workflow",
  workflowHeading: "From Part Number Enquiry to Hangar Delivery",
  workflowSteps: [
    {
      step: "01",
      title: "Part Identification",
      desc: "Share your required P/N, alternate numbers, or aircraft platform for immediate cross-reference.",
    },
    {
      step: "02",
      title: "Trace & Tag Verification",
      desc: "We verify FAA 8130-3, EASA Form 1, or OEM CoC documentation and shelf-life status upfront.",
    },
    {
      step: "03",
      title: "Commercial Quotation",
      desc: "Receive clear unit pricing, condition codes (NE / OH / SV), MOQ, and dispatch timelines.",
    },
    {
      step: "04",
      title: "Priority Dispatch",
      desc: "Parts are packed to ATA / ESD standards and shipped from our India hubs to your hangar.",
    },
  ],
  ctaHeading: "Need Urgent Aircraft Spares or Fleet Quotes?",
  ctaSubtitle:
    "Connect directly with our Sonipat Parts Division or New Delhi corporate office for immediate pricing, trace verification, and AOG dispatch.",
  ctaBannerImage: "/images/enquiry-banner.jpg",
};

export const DEFAULT_CONTACT_PAGE: ContactPageSettings = {
  heroBadge: "24/7 AOG Desk & Commercial RFQ",
  heroTitle: "Direct Line to Certified",
  heroHighlight: "Aerospace Supply.",
  heroSubtitle:
    "Submit part numbers for rapid pricing, verify FAA 8130-3 / EASA Form 1 tag availability, or escalate an urgent AOG requirement directly to our team.",
  heroBadges: [
    "Rapid AOG Turnaround",
    "FAA 8130-3 & EASA Form 1 Trace",
    "Direct WhatsApp & Phone Desk",
  ],
  officeHoursText: "Mon – Sat: 8:00 AM – 8:00 PM IST • 24/7 AOG Priority",
  formEyebrow: "Submit Request",
  formHeading: "Parts RFQ & General Enquiry",
  highlights: [
    {
      title: "Verified Tag & Trace",
      desc: "Every quotation clearly confirms condition codes and FAA 8130-3 / EASA Form 1 availability upfront.",
    },
    {
      title: "Fast BOM Quoting",
      desc: "Send multi-line procurement lists for consolidated pricing and scheduled dispatch planning.",
    },
    {
      title: "Global Courier Ready",
      desc: "ATA Spec 300 and ESD-safe packing from our Sonipat & New Delhi warehouses to your hangar.",
    },
  ],
  faqEyebrow: "Common Questions",
  faqHeading: "Procurement & Dispatch FAQs",
  faqs: [
    {
      q: "How fast do you respond to AOG & urgent part requests?",
      a: "Urgent AOG enquiries submitted via our priority toggle, phone, or WhatsApp desk are reviewed immediately by our duty team, with availability and dispatch options shared within hours.",
    },
    {
      q: "What traceability documentation is included with shipments?",
      a: "Depending on part condition (NE, OH, SV), shipments include FAA 8130-3, EASA Form 1, OEM Certificate of Conformance (CoC), or back-to-birth trace logs.",
    },
    {
      q: "Can we submit a multi-line Bill of Materials (BOM)?",
      a: "Yes. Paste your part numbers, quantities, and target aircraft platform in the RFQ form or email our sales desk directly for a consolidated line-item quotation.",
    },
    {
      q: "Where do you dispatch orders from?",
      a: "Orders are picked, inspected, and packed to ATA Spec 300 / ESD standards from our Sonipat Aviation Parts Division and New Delhi hubs for domestic and international delivery.",
    },
  ],
};

export const DEFAULT_DISTRIBUTORS: DistributorSettings = {
  headingPrefix: "Authorized",
  headingHighlight: "Distributors",
  items: [
    { id: "airbus", name: "Airbus", logoUrl: "", active: true },
    { id: "boeing", name: "Boeing", logoUrl: "", active: true },
    { id: "ppg", name: "PPG Aerospace", logoUrl: "", active: true },
    { id: "3m", name: "3M", logoUrl: "", active: true },
    { id: "ge", name: "GE Aerospace", logoUrl: "", active: true },
    { id: "pw", name: "Pratt & Whitney", logoUrl: "", active: true },
    { id: "cfm", name: "CFM International", logoUrl: "", active: true },
    { id: "rolls", name: "Rolls-Royce", logoUrl: "", active: true },
  ],
};

export const DEFAULT_HOME_SECTIONS: HomeSectionsSettings = {
  achievementsPrefix: "Achieve",
  achievementsHighlight: "ments",
  achievements: [
    { target: 8, suffix: "+", label: "Years in Business" },
    { target: 98, suffix: "%", label: "Customer Satisfaction" },
    { target: 150, suffix: "+", label: "Customers" },
    { target: 40, suffix: "+", label: "Global supplier base" },
  ],
  testimonialsPrefix: "Testi",
  testimonialsHighlight: "monials",
  testimonialsBackgroundImage: "/images/industry-aviation.jpg",
  testimonials: [
    {
      name: "Rajesh Kulkarni",
      company: "SkyLine MRO Services",
      quote:
        "NEXOLITE has streamlined our AOG consumables and rotable sourcing. Their FAA 8130-3 paperwork verification saves our receiving team hours every week.",
    },
    {
      name: "Ananya Deshmukh",
      company: "AeroFleet India",
      quote:
        "Consistent stock availability from their Sonipat hub and transparent lead times. Whenever we escalate an urgent requirement, their team responds immediately.",
    },
    {
      name: "Vikramaditya Nair",
      company: "Horizon Aviation",
      quote:
        "Dependable partner for aerospace sealants, brake assemblies, and hydraulic spares. Every batch arrives well-packed with complete trace documentation.",
    },
  ],
};

export const DEFAULT_CAREERS: JobOpening[] = [
  {
    id: "job-procurement-exec",
    title: "Aviation Procurement & RFQ Executive",
    department: "Sales & Procurement",
    location: "New Delhi / Sonipat",
    type: "Full-Time",
    experience: "2–5 Years",
    summary:
      "Manage inbound airline and Part-145 MRO RFQs, cross-reference aerospace part numbers, and coordinate OEM/stockist quotations.",
    requirements: [
      "Experience in aviation spares, consumables, or industrial B2B procurement",
      "Strong familiarity with P/N cross-referencing and commercial quoting",
      "Clear written & verbal communication with domestic and global vendors",
    ],
    published: true,
    createdAt: "2026-12-08",
  },
  {
    id: "job-qa-trace",
    title: "Quality & Traceability Specialist",
    department: "Quality & Compliance",
    location: "Sonipat, Haryana",
    type: "Full-Time",
    experience: "3+ Years",
    summary:
      "Inspect incoming aviation rotables and consumables, verify FAA 8130-3 / EASA Form 1 / CoC documentation, and maintain shelf-life audits.",
    requirements: [
      "Working knowledge of FAA 8130-3, EASA Form 1, and OEM CoC paperwork",
      "Attention to batch lot tracking, FIFO rotation, and ESD packaging norms",
      "Prior experience in Part-145 stores or aerospace QA preferred",
    ],
    published: true,
    createdAt: "2026-12-08",
  },
  {
    id: "job-logistics-coord",
    title: "Warehouse & AOG Dispatch Coordinator",
    department: "Operations & Logistics",
    location: "Sonipat, Haryana",
    type: "Full-Time",
    experience: "1–4 Years",
    summary:
      "Coordinate high-priority AOG picking, ATA Spec 300 packing, inventory staging, and domestic/international courier dispatch.",
    requirements: [
      "Hands-on experience in warehouse inventory & urgent dispatch workflows",
      "Familiarity with dangerous goods / temperature-controlled handling a plus",
      "High ownership for on-time dispatch SLAs",
    ],
    published: true,
    createdAt: "2026-12-08",
  },
  {
    id: "job-b2b-account",
    title: "B2B Key Account Manager — Aviation & Fleet",
    department: "Sales & Procurement",
    location: "New Delhi (Hybrid)",
    type: "Full-Time",
    experience: "3–6 Years",
    summary:
      "Build long-term supply partnerships with airlines, MRO hangars, and automotive/industrial fleet operators across India.",
    requirements: [
      "Proven B2B account management track record in aviation or industrial supply",
      "Ability to structure recurring supply contracts and multi-SKU BOMs",
      "Willingness to travel to regional hubs and customer facilities",
    ],
    published: true,
    createdAt: "2026-12-08",
  },
];

const SEED_DATA: DatabaseSchema = {
  brand: {
    companyName: "NEXOLITE AEROSPACE PARTS PVT. LTD.",
    contactPerson: "Rajeev Kumar",
    lightLogoUrl: "/images/logo-light.png",
    darkLogoUrl: "/images/logo-dark.png",
    tagline: "Where Expertise Meets Agility",
    contactEmail: "helpdesk.nexolite@gmail.com",
    contactPhone: "9667964666",
    whatsapp: "9667964666",
    address: "NEXOLITE AVIATION PARTS DIVISION, SONIPAT, HARYANA, INDIA - 131001",
    registeredAddress:
      "PLOT NO : 57, BLOCK C, NANHEY PARK, UTTAM NAGAR, WEST DELHI - 110059",
  },
  categories: [
    {
      id: "adhesives",
      name: "Adhesives",
      description: "Aerospace and industrial structural bonding adhesives.",
      image: "/images/prod-cat-adhesives.jpg",
    },
    {
      id: "coatings",
      name: "Coatings",
      description: "Protective aerospace coatings and primers.",
      image: "/images/prod-cat-coatings.jpg",
    },
    {
      id: "mechanical-items",
      name: "Mechanical Items",
      description: "Precision MRO tools, rivet guns, and torque equipment.",
      image: "/images/prod-cat-mechanical.jpg",
    },
    {
      id: "cleaners",
      name: "Cleaners",
      description: "Fast-evaporating aviation and workshop solvent cleaners.",
      image: "/images/cat-automotive.jpg",
    },
    {
      id: "lubricants",
      name: "Lubricants",
      description: "Synthetic turbine oils and high-load aviation lubricants.",
      image: "/images/prod-cat-lubricants.jpg",
    },
    {
      id: "mechanical-consumables",
      name: "Mechanical Expendables",
      description: "MS/NAS fasteners, safety wire, and airframe hardware.",
      image: "/images/prod-titanium-fasteners.jpg",
    },
    {
      id: "tapes",
      name: "Tapes",
      description: "Kapton, aluminum foil, PTFE, and industrial masking tapes.",
      image: "/images/prod-cat-tapes.jpg",
    },
    {
      id: "ndt-chemicals",
      name: "NDT Chemicals",
      description: "Non-destructive testing penetrants, developers, and removers.",
      image: "/images/prod-cat-ndt.jpg",
    },
    {
      id: "oils",
      name: "Oils",
      description: "Aviation turbine oils, hydraulic fluids, and fleet oils.",
      image: "/images/industry-automotive.jpg",
    },
    {
      id: "paints",
      name: "Paints",
      description: "Aircraft exterior topcoats and corrosion-resistant paints.",
      image: "/images/prod-cat-coatings.jpg",
    },
    {
      id: "greases",
      name: "Greases",
      description: "Extreme-pressure airframe, wheel bearing, and synthetic greases.",
      image: "/images/prod-cat-lubricants.jpg",
    },
    {
      id: "sealants",
      name: "Sealants",
      description: "Polysulfide fuel-tank, fuselage, and firewall sealants.",
      image: "/images/cat-aviation.jpg",
    },
  ],
  brands: ["NEXOLITE"],
  heroSlides: DEFAULT_HERO_SLIDES,
  blogs: DEFAULT_BLOGS,
  careers: DEFAULT_CAREERS,
  careerPage: DEFAULT_CAREER_PAGE,
  aboutPage: DEFAULT_ABOUT_PAGE,
  contactPage: DEFAULT_CONTACT_PAGE,
  distributors: DEFAULT_DISTRIBUTORS,
  homeSections: DEFAULT_HOME_SECTIONS,
  users: [],
  products: [
    {
      id: "nx-eng-780t",
      sku: "NX-ENG-780T",
      name: "High-Pressure Turbine Blade Set (HPT Stage 1)",
      brand: "NEXOLITE",
      category: "Mechanical Items",
      industry: "Commercial",
      image: "/images/prod-turbine-blade.jpg",
      images: ["/images/prod-turbine-blade.jpg"],
      shortDescription:
        "Single-crystal nickel superalloy HPT Stage-1 blades with thermal barrier coating for narrow-body turbofan engines.",
      description:
        "Engineered for commercial turbofan hot-section overhauls, our NEXOLITE HPT Stage-1 blade sets offer superior creep resistance, precision internal cooling channels, and full dual-release traceability.",
      priceRange: "₹3,50,000 – ₹4,80,000 / set",
      moq: "1 matched set",
      leadTime: "3–5 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Alloy Grade", value: "CMSX-4 Single-Crystal Nickel" },
        { label: "Certification", value: "FAA 8130-3 / EASA Form 1" },
        { label: "Engine Fitment", value: "CFM56 / LEAP Series" },
        { label: "Condition", value: "Factory New (FN) — Traceable" },
      ],
      applications: [
        "Commercial Narrow-Body Turbofans",
        "Part-145 Engine Overhaul Shops",
        "Hot-Section Refurbishment & AOG",
      ],
    },
    {
      id: "nx-lgd-410c",
      sku: "NX-LGD-410C",
      name: "Carbon Multi-Disc Aircraft Brake Assembly",
      brand: "NEXOLITE",
      category: "Mechanical Items",
      industry: "Commercial",
      image: "/images/prod-carbon-brake.jpg",
      images: ["/images/prod-carbon-brake.jpg"],
      shortDescription:
        "High-energy carbon-carbon brake stack engineered for rapid thermal dissipation and extended landing cycles.",
      description:
        "Built for high-utilization commercial airliners, the NX-LGD-410C carbon multi-disc assembly minimizes landing weight while delivering reliable stopping energy across short-turnaround routes.",
      priceRange: "₹5,65,000 – ₹7,00,000 / unit",
      moq: "2 assemblies",
      leadTime: "2–4 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Friction Material", value: "Carbon-Carbon Composite" },
        { label: "Max Energy Rating", value: "68 MJ Certified" },
        { label: "Certification", value: "FAA TSO-C135a / EASA" },
        { label: "Aircraft Fitment", value: "A320 / B737 NG Family" },
      ],
      applications: [
        "Main Landing Gear Overhaul",
        "Commercial Airline Line Maintenance",
        "AOG Wheel & Brake Replacement",
      ],
    },
    {
      id: "nx-hyd-3000p",
      sku: "NX-HYD-3000P",
      name: "3000 PSI Axial Piston Hydraulic Actuator",
      brand: "NEXOLITE",
      category: "Mechanical Items",
      industry: "All Aircraft",
      image: "/images/prod-hydraulic-actuator.jpg",
      images: ["/images/prod-hydraulic-actuator.jpg"],
      shortDescription:
        "Precision flight-control and landing gear hydraulic actuator built to withstand high-frequency pressure cycling.",
      description:
        "Machined from forged aerospace aluminum with corrosion-resistant stainless steel rams, the NX-HYD-3000P actuator delivers leak-free actuation for landing gear doors, flaps, and primary flight surfaces.",
      priceRange: "₹2,05,000 – ₹2,55,000 / unit",
      moq: "1 unit",
      leadTime: "2–3 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Operating Pressure", value: "3,000 PSI Nominal" },
        { label: "Fluid Compatibility", value: "Skydrol LD-4 / MIL-PRF-83282" },
        { label: "Housing Alloy", value: "7075-T6 Forged Aluminum" },
        { label: "Release Docs", value: "Dual Release 8130-3 / Form 1" },
      ],
      applications: [
        "Flap & Slat Actuation Systems",
        "Landing Gear Extension & Retraction",
        "Primary Flight Control Surfaces",
      ],
    },
    {
      id: "nx-afr-920ti",
      sku: "NX-AFR-920TI",
      name: "NAS/MS Titanium Structural Fastener Kit",
      brand: "NEXOLITE",
      category: "Mechanical Expendables",
      industry: "All Aircraft",
      image: "/images/prod-titanium-fasteners.jpg",
      images: ["/images/prod-titanium-fasteners.jpg"],
      shortDescription:
        "Certified Ti-6Al-4V aerospace structural bolts, hi-lok pins, self-locking nuts, and shear rivets for airframe assembly.",
      description:
        "Curated for heavy C/D-check airframe maintenance and structural repairs, every NEXOLITE titanium fastener kit ships with complete mill test reports, lot traceability, and Certificate of Conformity.",
      priceRange: "₹28,000 – ₹41,000 / kit",
      moq: "5 kits",
      leadTime: "24–48 hours",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Material", value: "Ti-6Al-4V Grade 5 Titanium" },
        { label: "Standards", value: "NAS6203 / MS21042 / AS9100" },
        { label: "Tensile Strength", value: "160 KSI Minimum" },
        { label: "Traceability", value: "100% Mill Cert & CoC" },
      ],
      applications: [
        "Wing-to-Body Fairing Joints",
        "Fuselage Skin & Frame Repair",
        "Primary Airframe Structural Checks",
      ],
    },
    {
      id: "nx-avn-520p",
      sku: "NX-AVN-520P",
      name: "Heated Pitot-Static Air Data Probe",
      brand: "NEXOLITE",
      category: "Mechanical Items",
      industry: "Regional & Business",
      image: "/images/prod-pitot-probe.jpg",
      images: ["/images/prod-pitot-probe.jpg"],
      shortDescription:
        "Anti-ice electrically heated pitot-static sensor delivering accurate airspeed and altitude readings in all weather.",
      description:
        "Qualified to DO-160G environmental standards, the NX-AVN-520P air data probe features rapid-response anti-icing elements and precision pressure ports for commercial and regional jet flight decks.",
      priceRange: "₹1,55,000 – ₹1,90,000 / unit",
      moq: "1 unit",
      leadTime: "2–4 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Heater Input", value: "28V DC / 115V AC Anti-Ice" },
        { label: "Calibration Accuracy", value: "±0.5 kt Airspeed" },
        { label: "Ceiling Rating", value: "Up to 51,000 ft" },
        { label: "Certification", value: "DO-160G / FAA 8130-3" },
      ],
      applications: [
        "Commercial Airliner Air Data Computers",
        "Regional & Business Jet Avionics",
        "AOG Flight Deck Sensor Replacements",
      ],
    },
    {
      id: "nx-eng-240apu",
      sku: "NX-ENG-240APU",
      name: "APU Starter-Generator & Igniter Module",
      brand: "NEXOLITE",
      category: "Mechanical Items",
      industry: "All Aircraft",
      image: "/images/prod-apu-starter.jpg",
      images: ["/images/prod-apu-starter.jpg"],
      shortDescription:
        "High-reliability auxiliary power unit starter-generator and dual-channel igniter assembly for rapid gate turnarounds.",
      description:
        "Built for dependable cold-soak starts and continuous electrical load support, the NX-ENG-240APU module comes bench-tested with full release documentation and immediate AOG stock availability.",
      priceRange: "₹2,55,000 – ₹3,35,000 / unit",
      moq: "1 unit",
      leadTime: "2–3 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Output Rating", value: "28V DC / 400A Continuous" },
        { label: "Unit Weight", value: "11.4 kg" },
        { label: "Condition", value: "Factory New / Overhauled (OH)" },
        { label: "Warranty", value: "12 Months / 1,500 Flight Hours" },
      ],
      applications: [
        "Auxiliary Power Unit (APU) Overhaul",
        "Aircraft Ground Start Systems",
        "Airline Fleet AOG Spare Pools",
      ],
    },
  ],
  enquiries: [
    {
      id: "ENQ-1042",
      type: "product",
      name: "Marcus Vance",
      company: "Vance Aviation MRO",
      email: "m.vance@vanceaviation.com",
      phone: "+91 92204 42292",
      productId: "nx-eng-780t",
      productName: "High-Pressure Turbine Blade Set (HPT Stage 1)",
      quantity: "2 matched sets",
      message:
        "Requesting FAA 8130-3 dual-release pricing and immediate AOG dispatch timing.",
      internalNotes: "Sent Q1 commercial price sheet.",
      status: "Quoted",
      createdAt: "2026-12-03",
    },
    {
      id: "ENQ-1043",
      type: "product",
      name: "Elena Rostova",
      company: "Skyline Regional Airways",
      email: "erostova@skylineregional.aero",
      phone: "+91 92204 42292",
      productId: "nx-lgd-410c",
      productName: "Carbon Multi-Disc Aircraft Brake Assembly",
      quantity: "6 assemblies",
      message:
        "Need quarterly replenishment quote for our A320 fleet main landing gear brake overhaul.",
      internalNotes: "",
      status: "New",
      createdAt: "2026-12-04",
    },
  ],
};

export function readDb(): DatabaseSchema {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(SEED_DATA, null, 2), "utf-8");
    return SEED_DATA;
  }
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw) as DatabaseSchema;
}

export function writeDb(data: DatabaseSchema): void {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}
