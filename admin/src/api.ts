export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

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

export interface RegisteredUser {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  createdAt: string;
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

export type PartnerType = "Distributorship" | "Dealership";

export interface RegisteredPartner {
  id: string;
  name: string;
  partnerType: PartnerType;
  address?: string;
  mobile?: string;
  createdAt: string;
}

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

const TOKEN_KEY = "nexolite_admin_jwt";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (res.status === 401) {
    clearToken();
    throw new Error("Unauthorized");
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export function resolveDocumentUrl(url: string, name?: string): string {
  const clean = url.trim();
  if (!clean) return clean;
  if (
    clean.includes("res.cloudinary.com/") &&
    (/\/raw\/upload\//i.test(clean) || /\.pdf($|\?)/i.test(clean))
  ) {
    const params = new URLSearchParams({ url: clean });
    if (name?.trim()) params.set("name", name.trim());
    return `${API_URL}/api/documents/download?${params.toString()}`;
  }
  return clean;
}
