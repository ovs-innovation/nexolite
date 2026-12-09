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

export interface UserAccount {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: "user";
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
  users?: UserAccount[];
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
    contactEmail: "sales@nexolite.in",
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
      name: "Mechanical Consumables",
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
  users: [],
  products: [
    {
      id: "nx-eng-780t",
      sku: "NX-ENG-780T",
      name: "High-Pressure Turbine Blade Set (HPT Stage 1)",
      brand: "NEXOLITE",
      category: "Engine & Propulsion Parts",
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
      category: "Landing Gear & Hydraulics",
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
      category: "Landing Gear & Hydraulics",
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
      category: "Airframe & Fasteners",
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
      category: "Avionics & Rotables",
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
      category: "Engine & Propulsion Parts",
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
