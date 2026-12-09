import dns from "dns";
import mongoose, { Schema } from "mongoose";
import {
  BlogPost,
  BrandSettings,
  CategoryInfo,
  DEFAULT_BLOGS,
  Enquiry,
  HeroSlide,
  Product,
  readDb,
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
}

const SiteConfigSchema = new Schema<SiteConfigDoc>(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    brand: { type: Schema.Types.Mixed, required: true },
    brands: { type: [String], default: ["NEXOLITE", "TRUOMEGA"] },
    heroSlides: { type: Schema.Types.Mixed, default: [] },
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

export const ProductModel =
  mongoose.models.Product || mongoose.model<Product>("Product", ProductSchema);
export const CategoryModel =
  mongoose.models.Category ||
  mongoose.model<CategoryInfo>("Category", CategorySchema);
export const EnquiryModel =
  mongoose.models.Enquiry || mongoose.model<Enquiry>("Enquiry", EnquirySchema);
export const BlogModel =
  mongoose.models.BlogPost || mongoose.model<BlogPost>("BlogPost", BlogPostSchema);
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

    const existingCfg = await SiteConfigModel.findOne({ key: "default" });
    if (!existingCfg) {
      await SiteConfigModel.create({
        key: "default",
        brand: seed.brand,
        brands: seed.brands,
        heroSlides: seed.heroSlides,
      });
      console.log("Seeded site config into MongoDB");
    } else if (!existingCfg.heroSlides || existingCfg.heroSlides.length === 0) {
      existingCfg.heroSlides = seed.heroSlides;
      await existingCfg.save();
      console.log("Seeded heroSlides into existing MongoDB site config");
    }

    return true;
  } catch (err) {
    mongoReady = false;
    console.error("MongoDB connection failed:", err);
    return false;
  }
}
