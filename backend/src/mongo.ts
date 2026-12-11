import dns from "dns";
import mongoose, { Schema } from "mongoose";
import {
  AboutPageSettings,
  BlogPost,
  BrandSettings,
  CareerPageSettings,
  CategoryInfo,
  ContactPageSettings,
  DEFAULT_ABOUT_PAGE,
  DEFAULT_BLOGS,
  DEFAULT_CAREER_PAGE,
  DEFAULT_CAREERS,
  DEFAULT_CONTACT_PAGE,
  DEFAULT_DISTRIBUTORS,
  DEFAULT_HOME_SECTIONS,
  DistributorSettings,
  Enquiry,
  HeroSlide,
  HomeSectionsSettings,
  JobOpening,
  OtpRecord,
  PartnershipApplication,
  Product,
  readDb,
  RegisteredPartner,
  UserAccount,
} from "./db.js";

const ProductSchema = new Schema<Product>(
  {
    id: { type: String, required: true, unique: true, index: true },
    sku: { type: String, required: true },
    name: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    industry: {
      type: String,
      enum: ["Commercial", "Regional & Business", "All Aircraft"],
      default: "All Aircraft",
    },
    image: { type: String, required: true },
    images: { type: [String], default: [] },
    shortDescription: { type: String, default: "" },
    description: { type: String, default: "" },
    priceRange: { type: String, default: "Request Quote" },
    moq: { type: String, default: "1 unit" },
    leadTime: { type: String, default: "2–4 business days" },
    inStock: { type: Boolean, default: true },
    published: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    specs: {
      type: [{ label: String, value: String }],
      default: [],
    },
    applications: { type: [String], default: [] },
    technicalDocuments: {
      type: [{ name: String, url: String }],
      default: [],
    },
  },
  { timestamps: true }
);

const CategorySchema = new Schema<CategoryInfo>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    description: { type: String, default: "" },
    image: { type: String, default: "/images/why-choose.jpg" },
  },
  { timestamps: true }
);

const EnquirySchema = new Schema<Enquiry>(
  {
    id: { type: String, required: true, unique: true, index: true },
    type: { type: String, enum: ["product", "contact"], default: "product" },
    name: { type: String, required: true },
    company: { type: String, default: "" },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    productId: { type: String },
    productName: { type: String, default: "General Enquiry" },
    quantity: { type: String, default: "TBD" },
    message: { type: String, required: true },
    internalNotes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["New", "In Review", "Quoted", "Closed"],
      default: "New",
    },
    createdAt: { type: String, required: true },
  },
  { timestamps: { createdAt: "savedAt", updatedAt: "updatedAt" } }
);

interface SiteConfigDoc {
  key: string;
  brand: BrandSettings;
  brands: string[];
  heroSlides: HeroSlide[];
  careerPage?: CareerPageSettings;
  aboutPage?: AboutPageSettings;
  contactPage?: ContactPageSettings;
  distributors?: DistributorSettings;
  homeSections?: HomeSectionsSettings;
}

const SiteConfigSchema = new Schema<SiteConfigDoc>(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    brand: { type: Schema.Types.Mixed, required: true },
    brands: { type: [String], default: ["NEXOLITE", "TRUOMEGA"] },
    heroSlides: { type: Schema.Types.Mixed, default: [] },
    careerPage: { type: Schema.Types.Mixed, default: DEFAULT_CAREER_PAGE },
    aboutPage: { type: Schema.Types.Mixed, default: DEFAULT_ABOUT_PAGE },
    contactPage: { type: Schema.Types.Mixed, default: DEFAULT_CONTACT_PAGE },
    distributors: { type: Schema.Types.Mixed, default: DEFAULT_DISTRIBUTORS },
    homeSections: { type: Schema.Types.Mixed, default: DEFAULT_HOME_SECTIONS },
  },
  { timestamps: true }
);

const BlogPostSchema = new Schema<BlogPost>(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, index: true },
    title: { type: String, required: true },
    category: { type: String, default: "Industry Insights" },
    excerpt: { type: String, default: "" },
    content: { type: String, required: true },
    image: { type: String, default: "/images/hero-aviation.jpg" },
    author: { type: String, default: "NEXOLITE Team" },
    readTime: { type: String, default: "3 min read" },
    published: { type: Boolean, default: true },
    createdAt: { type: String, required: true },
  },
  { timestamps: { createdAt: "savedAt", updatedAt: "updatedAt" } }
);

const CareerSchema = new Schema<JobOpening>(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    department: { type: String, default: "Sales & Procurement" },
    location: { type: String, default: "New Delhi / Sonipat" },
    type: { type: String, default: "Full-Time" },
    experience: { type: String, default: "2+ Years" },
    summary: { type: String, required: true },
    requirements: { type: [String], default: [] },
    published: { type: Boolean, default: true },
    createdAt: { type: String, required: true },
  },
  { timestamps: { createdAt: "savedAt", updatedAt: "updatedAt" } }
);

const UserSchema = new Schema<UserAccount>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    company: { type: String, default: "" },
    email: { type: String, required: true, unique: true, index: true },
    phone: { type: String, default: "" },
    passwordHash: { type: String, default: "" },
    role: { type: String, enum: ["user"], default: "user" },
    createdAt: { type: String, required: true },
  },
  { timestamps: { createdAt: "savedAt", updatedAt: "updatedAt" } }
);

const OtpSchema = new Schema<OtpRecord>(
  {
    email: { type: String, required: true, index: true },
    purpose: { type: String, enum: ["login", "register"], required: true },
    codeHash: { type: String, required: true },
    expiresAt: { type: Number, required: true },
    attempts: { type: Number, default: 0 },
  },
  { timestamps: true }
);
OtpSchema.index({ email: 1, purpose: 1 }, { unique: true });

const PartnershipApplicationSchema = new Schema<PartnershipApplication>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    address: { type: String, required: true },
    mobile: { type: String, required: true },
    partnerType: {
      type: String,
      enum: ["Distributorship", "Dealership"],
      required: true,
    },
    email: { type: String, default: "" },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "reviewed", "approved", "rejected"],
      default: "new",
    },
    createdAt: { type: String, required: true },
  },
  { timestamps: { createdAt: "savedAt", updatedAt: "updatedAt" } }
);

const RegisteredPartnerSchema = new Schema<RegisteredPartner>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    partnerType: {
      type: String,
      enum: ["Distributorship", "Dealership"],
      required: true,
    },
    address: { type: String, default: "" },
    mobile: { type: String, default: "" },
    createdAt: { type: String, required: true },
  },
  { timestamps: { createdAt: "savedAt", updatedAt: "updatedAt" } }
);

export const ProductModel =
  mongoose.models.Product || mongoose.model<Product>("Product", ProductSchema);
export const CategoryModel =
  mongoose.models.Category ||
  mongoose.model<CategoryInfo>("Category", CategorySchema);
export const EnquiryModel =
  mongoose.models.Enquiry || mongoose.model<Enquiry>("Enquiry", EnquirySchema);
export const BlogModel =
  mongoose.models.BlogPost || mongoose.model<BlogPost>("BlogPost", BlogPostSchema);
export const CareerModel =
  mongoose.models.JobOpening || mongoose.model<JobOpening>("JobOpening", CareerSchema);
export const UserModel =
  mongoose.models.UserAccount ||
  mongoose.model<UserAccount>("UserAccount", UserSchema);
export const OtpModel =
  mongoose.models.OtpRecord ||
  mongoose.model<OtpRecord>("OtpRecord", OtpSchema);
export const PartnershipApplicationModel =
  mongoose.models.PartnershipApplication ||
  mongoose.model<PartnershipApplication>(
    "PartnershipApplication",
    PartnershipApplicationSchema
  );
export const RegisteredPartnerModel =
  mongoose.models.RegisteredPartner ||
  mongoose.model<RegisteredPartner>(
    "RegisteredPartner",
    RegisteredPartnerSchema
  );
export const SiteConfigModel =
  mongoose.models.SiteConfig ||
  mongoose.model<SiteConfigDoc>("SiteConfig", SiteConfigSchema);

let mongoReady = false;

export function isMongoConnected(): boolean {
  return mongoReady && mongoose.connection.readyState === 1;
}

export function cleanDoc<T>(doc: Record<string, unknown> | null): T | null {
  if (!doc) return null;
  const copy = { ...doc };
  delete copy._id;
  delete copy.__v;
  delete copy.savedAt;
  delete copy.updatedAt;
  delete copy.createdAt;
  // Preserve string createdAt on Enquiry if present in original doc
  if (typeof doc.createdAt === "string") {
    copy.createdAt = doc.createdAt;
  }
  return copy as T;
}

export async function connectMongo(): Promise<boolean> {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGO_URI is not set; using local db.json storage.");
    return false;
  }

  try {
    if (uri.startsWith("mongodb+srv://")) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }
    await mongoose.connect(uri, {
      dbName: process.env.MONGO_DB_NAME || "nexolite",
      serverSelectionTimeoutMS: 8000,
    });
    mongoReady = true;
    console.log("Connected to MongoDB (db: nexolite)");

    // Seed MongoDB collections from db.json if empty
    const seed = readDb();

    const prodCount = await ProductModel.countDocuments();
    if (prodCount === 0 && seed.products.length > 0) {
      await ProductModel.insertMany(seed.products);
      console.log(`Seeded ${seed.products.length} products into MongoDB`);
    }

    const catCount = await CategoryModel.countDocuments();
    if (catCount === 0 && seed.categories.length > 0) {
      await CategoryModel.insertMany(seed.categories);
      console.log(`Seeded ${seed.categories.length} categories into MongoDB`);
    }

    const enqCount = await EnquiryModel.countDocuments();
    if (enqCount === 0 && seed.enquiries.length > 0) {
      await EnquiryModel.insertMany(seed.enquiries);
      console.log(`Seeded ${seed.enquiries.length} enquiries into MongoDB`);
    }

    const blogCount = await BlogModel.countDocuments();
    const seedBlogs = seed.blogs?.length ? seed.blogs : DEFAULT_BLOGS;
    if (blogCount === 0 && seedBlogs.length > 0) {
      await BlogModel.insertMany(seedBlogs);
      console.log(`Seeded ${seedBlogs.length} blog posts into MongoDB`);
    }

    const careerCount = await CareerModel.countDocuments();
    const seedCareers = seed.careers?.length ? seed.careers : DEFAULT_CAREERS;
    if (careerCount === 0 && seedCareers.length > 0) {
      await CareerModel.insertMany(seedCareers);
      console.log(`Seeded ${seedCareers.length} career postings into MongoDB`);
    }

    const existingCfg = await SiteConfigModel.findOne({ key: "default" });
    if (!existingCfg) {
      await SiteConfigModel.create({
        key: "default",
        brand: seed.brand,
        brands: seed.brands,
        heroSlides: seed.heroSlides,
        careerPage: seed.careerPage || DEFAULT_CAREER_PAGE,
        aboutPage: seed.aboutPage || DEFAULT_ABOUT_PAGE,
        contactPage: seed.contactPage || DEFAULT_CONTACT_PAGE,
        distributors: seed.distributors || DEFAULT_DISTRIBUTORS,
        homeSections: seed.homeSections || DEFAULT_HOME_SECTIONS,
      });
      console.log("Seeded site config into MongoDB");
    } else {
      let modified = false;
      if (!existingCfg.heroSlides || existingCfg.heroSlides.length === 0) {
        existingCfg.heroSlides = seed.heroSlides;
        modified = true;
      }
      if (!existingCfg.careerPage) {
        existingCfg.careerPage = seed.careerPage || DEFAULT_CAREER_PAGE;
        existingCfg.markModified("careerPage");
        modified = true;
      }
      if (!existingCfg.aboutPage) {
        existingCfg.aboutPage = seed.aboutPage || DEFAULT_ABOUT_PAGE;
        existingCfg.markModified("aboutPage");
        modified = true;
      }
      if (!existingCfg.contactPage) {
        existingCfg.contactPage = seed.contactPage || DEFAULT_CONTACT_PAGE;
        existingCfg.markModified("contactPage");
        modified = true;
      }
      if (!existingCfg.distributors) {
        existingCfg.distributors = seed.distributors || DEFAULT_DISTRIBUTORS;
        existingCfg.markModified("distributors");
        modified = true;
      }
      if (!existingCfg.homeSections) {
        existingCfg.homeSections = seed.homeSections || DEFAULT_HOME_SECTIONS;
        existingCfg.markModified("homeSections");
        modified = true;
      }
      if (modified) {
        await existingCfg.save();
        console.log("Updated existing MongoDB site config defaults");
      }
    }

    return true;
  } catch (err) {
    mongoReady = false;
    console.error("MongoDB connection failed:", err);
    return false;
  }
}
