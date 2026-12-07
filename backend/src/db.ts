import fs from "fs";
import path from "path";

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  industry: "Aviation" | "Automobile" | "Both";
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
  lightLogoUrl: string;
  darkLogoUrl: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  whatsapp: string;
  address: string;
  registeredAddress: string;
}

export interface DatabaseSchema {
  brand: BrandSettings;
  categories: CategoryInfo[];
  brands: string[];
  products: Product[];
  enquiries: Enquiry[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

const SEED_DATA: DatabaseSchema = {
  brand: {
    companyName: "TRUOMEGA AVIATION (INDIA) PRIVATE MILITED",
    lightLogoUrl: "/images/truomega-logo.jpg",
    darkLogoUrl: "/images/truomega-logo.jpg",
    tagline: "One step shop",
    contactEmail: "sales@trueomega.in",
    contactPhone: "9220442292",
    whatsapp: "9220442292",
    address: "NEXOLITE AUTOMOTIVE TAPES DIVISION SONIPAT HARYANA INDIA-131001",
    registeredAddress:
      "PLOT NO : 57, BLOCK C, NANHEY PARK UTTAM NAGAR WEST DELHI-110059",
  },
  categories: [
    {
      id: "aviation-consumables",
      name: "Aviation Consumables",
      description:
        "Aerospace-grade sealants, turbine lubricants, hydraulic fluids, and precision MRO fasteners.",
      image: "/images/cat-aviation.jpg",
    },
    {
      id: "automobile-consumables",
      name: "Automobile Consumables",
      description:
        "Synthetic lubricants, brake & parts cleaners, shop wipes, and workshop maintenance fluids.",
      image: "/images/cat-automotive.jpg",
    },
    {
      id: "safety-ppe",
      name: "Safety & PPE",
      description:
        "Heavy-duty nitrile mechanic gloves, impact eyewear, hearing protection, and hangar safety gear.",
      image: "/images/cat-ppe.jpg",
    },
    {
      id: "nexolite-branded",
      name: "NEXOLITE Branded",
      description:
        "Our signature line of industrial-grade cleaners, degreasers, and workshop consumables.",
      image: "/images/why-choose.jpg",
    },
  ],
  brands: ["NEXOLITE", "TRUOMEGA"],
  products: [
    {
      id: "nx-av-seal-890",
      sku: "NX-AV-890B",
      name: "AeroSeal Fuel Tank & Fuselage Sealant",
      brand: "NEXOLITE",
      category: "Aviation Consumables",
      industry: "Aviation",
      image: "/images/cat-aviation.jpg",
      images: ["/images/cat-aviation.jpg"],
      shortDescription:
        "Two-part polysulfide aerospace sealant engineered for integral fuel tanks and pressurized fuselage joints.",
      description:
        "Formulated for commercial and general aviation MRO operations, AeroSeal 890B provides exceptional resistance to aviation jet fuels, synthetic lubricants, and extreme thermal cycling.",
      priceRange: "$68 – $85 / kit",
      moq: "12 kits",
      leadTime: "2–4 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Base Chemistry", value: "Polysulfide Elastomer" },
        { label: "Service Temp", value: "-54°C to +121°C" },
        { label: "Application Life", value: "2 Hours @ 25°C" },
        { label: "Packaging", value: "6 oz Semkit Cartridge" },
      ],
      applications: [
        "Integral Wing Fuel Tank Sealing",
        "Pressurized Fuselage Panels",
        "Windshield & Canopy Faying Surfaces",
      ],
    },
    {
      id: "nx-av-lube-2380",
      sku: "NX-AV-2380",
      name: "TurboShield Synthetic Turbine Oil",
      brand: "NEXOLITE",
      category: "Aviation Consumables",
      industry: "Aviation",
      image: "/images/industry-aviation.jpg",
      images: ["/images/industry-aviation.jpg"],
      shortDescription:
        "High-thermal-stability synthetic ester turbine lubricant for commercial jet engines and APUs.",
      description:
        "Designed to minimize coking and deposit formation in high-temperature bearing compartments, TurboShield 2380 delivers reliable lubrication across extended flight intervals.",
      priceRange: "$24 – $32 / quart",
      moq: "24 quarts (1 case)",
      leadTime: "2–3 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Viscosity @ 100°C", value: "5.1 cSt" },
        { label: "Flash Point", value: "246°C Min" },
        { label: "Pour Point", value: "-57°C" },
        { label: "Container", value: "1 Quart Metal Can" },
      ],
      applications: [
        "Commercial Turbofan Engines",
        "Auxiliary Power Units (APUs)",
        "Helicopter Gearboxes",
      ],
    },
    {
      id: "nx-au-brk-500",
      sku: "NX-AU-BRK500",
      name: "ProClean Non-Chlorinated Brake & Parts Cleaner",
      brand: "NEXOLITE",
      category: "Automobile Consumables",
      industry: "Automobile",
      image: "/images/cat-automotive.jpg",
      images: ["/images/cat-automotive.jpg"],
      shortDescription:
        "Fast-evaporating, residue-free solvent formulated for brake assemblies, calipers, and clutch components.",
      description:
        "ProClean 500 rapidly dissolves grease, brake fluid, and road grime without leaving oily films. Safe for high-volume automotive service bays and fleet maintenance shops.",
      priceRange: "$4.80 – $6.20 / can",
      moq: "24 cans (2 cases)",
      leadTime: "1–3 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Formulation", value: "Non-Chlorinated Fast Dry" },
        { label: "Net Weight", value: "14 oz Aerosol" },
        { label: "Residue", value: "Zero Residue" },
        { label: "Case Pack", value: "12 Cans / Case" },
      ],
      applications: [
        "Disc & Drum Brake Service",
        "CV Joint & Axle Degreasing",
        "General Automotive Workshop Prep",
      ],
    },
    {
      id: "nx-au-syn-5w30",
      sku: "NX-AU-5W30D",
      name: "VeloMax Full Synthetic 5W-30 Motor Oil",
      brand: "NEXOLITE",
      category: "Automobile Consumables",
      industry: "Automobile",
      image: "/images/industry-automotive.jpg",
      images: ["/images/industry-automotive.jpg"],
      shortDescription:
        "Full synthetic engine oil engineered for modern turbocharged gasoline and light-duty fleet vehicles.",
      description:
        "VeloMax 5W-30 provides superior wear protection, sludge control, and cold-start flow for dealerships, quick-lube chains, and commercial vehicle fleets.",
      priceRange: "$82 – $98 / 5-gal pail",
      moq: "4 pails",
      leadTime: "2–4 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Viscosity Grade", value: "SAE 5W-30" },
        { label: "Base Stock", value: "100% Full Synthetic" },
        { label: "Packaging", value: "5 Gallon Pail / 55 Gal Drum" },
      ],
      applications: [
        "Dealership Service Departments",
        "Commercial Light-Duty Fleets",
        "Independent Auto Repair Shops",
      ],
    },
    {
      id: "nx-ppe-nitrile",
      sku: "NX-PPE-8MIL",
      name: "GripForce 8-Mil Heavy-Duty Nitrile Gloves",
      brand: "NEXOLITE",
      category: "Safety & PPE",
      industry: "Both",
      image: "/images/cat-ppe.jpg",
      images: ["/images/cat-ppe.jpg"],
      shortDescription:
        "Diamond-textured, chemical-resistant 8-mil nitrile gloves for aviation and automotive technicians.",
      description:
        "Built to resist jet fuel, hydraulic fluids, solvents, and motor oil without tearing. Raised diamond texture ensures a secure grip in wet and oily environments.",
      priceRange: "$16 – $21 / box (100)",
      moq: "10 boxes (1 case)",
      leadTime: "1–2 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Thickness", value: "8 Mil" },
        { label: "Material", value: "Powder-Free Nitrile" },
        { label: "Texture", value: "Raised Diamond Grip" },
        { label: "Sizes", value: "M, L, XL, XXL" },
      ],
      applications: [
        "Aircraft Line Maintenance",
        "Automotive Engine & Brake Work",
        "Chemical & Solvent Handling",
      ],
    },
    {
      id: "nx-deg-bulk",
      sku: "NX-IND-DEG5",
      name: "NEXOLITE Heavy-Duty Hangar & Shop Degreaser",
      brand: "NEXOLITE",
      category: "NEXOLITE Branded",
      industry: "Both",
      image: "/images/why-choose.jpg",
      images: ["/images/why-choose.jpg"],
      shortDescription:
        "Concentrated water-based industrial degreaser for hangar floors, service bays, and heavy machinery.",
      description:
        "Our flagship NEXOLITE concentrated degreaser cuts through carbon buildup, hydraulic oil, and shop grime safely on concrete, aluminum, and painted surfaces.",
      priceRange: "$64 – $78 / 5-gal pail",
      moq: "2 pails",
      leadTime: "2–3 business days",
      inStock: true,
      published: true,
      featured: true,
      specs: [
        { label: "Dilution Ratio", value: "Up to 1:20" },
        { label: "pH Level", value: "10.5 (Alkaline)" },
        { label: "Container", value: "5 Gallon Pail" },
      ],
      applications: [
        "Aircraft Hangar Floor Cleaning",
        "Automotive Service Bay Washdown",
        "Heavy Equipment Maintenance",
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
      phone: "9220442292",
      productId: "nx-av-seal-890",
      productName: "AeroSeal Fuel Tank & Fuselage Sealant",
      quantity: "60 kits",
      message: "Requesting volume pricing and batch shelf-life details.",
      internalNotes: "Sent Q1 volume price sheet.",
      status: "Quoted",
      createdAt: "2026-12-03",
    },
    {
      id: "ENQ-1043",
      type: "product",
      name: "Elena Rostova",
      company: "Apex Fleet & Auto Services",
      email: "erostova@apexfleet.io",
      phone: "9220442292",
      productId: "nx-au-brk-500",
      productName: "ProClean Non-Chlorinated Brake & Parts Cleaner",
      quantity: "20 cases",
      message: "Need recurring monthly supply quote for 4 service locations.",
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
