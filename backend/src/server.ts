import "dotenv/config";
import crypto from "crypto";
import { v2 as cloudinary } from "cloudinary";
import cors from "cors";
import express from "express";
import {
  readDb,
  writeDb,
  Product,
  Enquiry,
  HeroSlide,
  DEFAULT_HERO_SLIDES,
  BlogPost,
  DEFAULT_BLOGS,
  JobOpening,
  DEFAULT_CAREERS,
  CareerPageSettings,
  DEFAULT_CAREER_PAGE,
  UserAccount,
} from "./db.js";
import {
  AuthRequest,
  requireAdmin,
  requireUser,
  signAdminToken,
  signUserToken,
} from "./middleware/auth.js";
import {
  BlogModel,
  CareerModel,
  CategoryModel,
  cleanDoc,
  connectMongo,
  EnquiryModel,
  isMongoConnected,
  ProductModel,
  SiteConfigModel,
  UserModel,
} from "./mongo.js";

const app = express();
const PORT = Number(process.env.PORT || 4000);
const cloudinaryUrl = process.env.CLOUDINARY_URL
  ? new URL(process.env.CLOUDINARY_URL)
  : null;
const cloudinaryCredentials = {
  cloud_name:
    cloudinaryUrl?.hostname || process.env.CLOUDINARY_CLOUD_NAME,
  api_key: cloudinaryUrl
    ? decodeURIComponent(cloudinaryUrl.username)
    : process.env.CLOUDINARY_API_KEY,
  api_secret: cloudinaryUrl
    ? decodeURIComponent(cloudinaryUrl.password)
    : process.env.CLOUDINARY_API_SECRET,
};

cloudinary.config(cloudinaryCredentials);

const ALLOWED_ORIGINS = (
  process.env.CORS_ORIGINS ||
  "http://localhost:3000,http://localhost:3001,http://localhost:5174"
)
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "nexolite-backend",
    database: isMongoConnected() ? "mongodb" : "json",
  });
});

// ========================
// PUBLIC ENDPOINTS
// ========================

app.get("/api/brand", async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.brand) {
      res.json(cfg.brand);
      return;
    }
  }
  const db = readDb();
  res.json(db.brand);
});

app.get("/api/hero-slides", async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.heroSlides?.length) {
      res.json(
        (cfg.heroSlides as HeroSlide[]).filter((s: HeroSlide) => s.active !== false)
      );
      return;
    }
  }
  const db = readDb();
  const slides = db.heroSlides?.length ? db.heroSlides : DEFAULT_HERO_SLIDES;
  res.json(slides.filter((s) => s.active !== false));
});

app.get("/api/blogs", async (_req, res) => {
  if (isMongoConnected()) {
    const posts = await BlogModel.find({ published: true })
      .sort({ savedAt: -1 })
      .lean();
    res.json(posts.map((b) => cleanDoc(b as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  const list = db.blogs?.length ? db.blogs : DEFAULT_BLOGS;
  res.json(list.filter((b) => b.published));
});

app.get("/api/blogs/:id", async (req, res) => {
  if (isMongoConnected()) {
    const post = await BlogModel.findOne({
      $or: [{ id: req.params.id }, { slug: req.params.id }],
      published: true,
    }).lean();
    if (!post) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }
    res.json(cleanDoc(post as Record<string, unknown>));
    return;
  }
  const db = readDb();
  const list = db.blogs?.length ? db.blogs : DEFAULT_BLOGS;
  const post = list.find(
    (b) => (b.id === req.params.id || b.slug === req.params.id) && b.published
  );
  if (!post) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }
  res.json(post);
});

app.get("/api/career-page", async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.careerPage) {
      res.json(cfg.careerPage);
      return;
    }
  }
  const db = readDb();
  res.json(db.careerPage || DEFAULT_CAREER_PAGE);
});

app.get("/api/careers", async (_req, res) => {
  if (isMongoConnected()) {
    const jobs = await CareerModel.find({ published: true })
      .sort({ savedAt: -1 })
      .lean();
    res.json(jobs.map((j) => cleanDoc(j as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  const list = Array.isArray(db.careers) ? db.careers : DEFAULT_CAREERS;
  res.json(list.filter((j) => j.published));
});

app.get("/api/categories", async (_req, res) => {
  if (isMongoConnected()) {
    const cats = await CategoryModel.find().lean();
    res.json(cats.map((c) => cleanDoc(c as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  res.json(db.categories);
});

app.get("/api/products", async (_req, res) => {
  if (isMongoConnected()) {
    const prods = await ProductModel.find({ published: true })
      .sort({ createdAt: -1 })
      .lean();
    res.json(prods.map((p) => cleanDoc(p as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  res.json(db.products.filter((p) => p.published));
});

app.get("/api/products/:id", async (req, res) => {
  if (isMongoConnected()) {
    const prod = await ProductModel.findOne({
      id: req.params.id,
      published: true,
    }).lean();
    if (!prod) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json(cleanDoc(prod as Record<string, unknown>));
    return;
  }
  const db = readDb();
  const product = db.products.find(
    (p) => p.id === req.params.id && p.published
  );
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(product);
});

app.post("/api/enquiries", requireUser, async (req, res) => {
  const body = req.body as Partial<Enquiry>;
  if (!body.name || !body.email || !body.message) {
    res.status(400).json({ error: "Name, email, and message are required" });
    return;
  }
  const created: Enquiry = {
    id: `ENQ-${Math.floor(1050 + Math.random() * 8900)}`,
    type: body.type === "contact" ? "contact" : "product",
    name: body.name,
    company: body.company || "",
    email: body.email,
    phone: body.phone || "",
    productId: body.productId,
    productName: body.productName || "General Enquiry",
    quantity: body.quantity || "TBD",
    message: body.message,
    internalNotes: "",
    status: "New",
    createdAt: new Date().toISOString().slice(0, 10),
  };

  if (isMongoConnected()) {
    const doc = await EnquiryModel.create(created);
    res.status(201).json(cleanDoc(doc.toObject()));
    return;
  }

  const db = readDb();
  db.enquiries.unshift(created);
  writeDb(db);
  res.status(201).json(created);
});

// ========================
// AUTHENTICATION
// ========================

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body as {
    email?: string;
    password?: string;
  };
  const adminEmail = process.env.ADMIN_EMAIL || "admin@nexolite.com";
  const adminPass = process.env.ADMIN_PASSWORD || "nexolite2026";

  if (
    email?.trim().toLowerCase() === adminEmail.toLowerCase() &&
    password === adminPass
  ) {
    const token = signAdminToken(adminEmail);
    res.json({ token, admin: { email: adminEmail } });
    return;
  }
  res.status(401).json({ error: "Invalid administrator credentials" });
});

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function sanitizeUser(u: UserAccount) {
  return {
    id: u.id,
    name: u.name,
    company: u.company,
    email: u.email,
    phone: u.phone,
    createdAt: u.createdAt,
  };
}

app.post("/api/users/register", async (req, res) => {
  const body = req.body as {
    name?: string;
    company?: string;
    email?: string;
    phone?: string;
    password?: string;
  };
  const name = body.name?.trim() || "";
  const email = body.email?.trim().toLowerCase() || "";
  const password = body.password || "";

  if (!name || !email || !password) {
    res
      .status(400)
      .json({ error: "Name, email, and password are required" });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: "Please provide a valid email address" });
    return;
  }
  if (password.length < 6) {
    res
      .status(400)
      .json({ error: "Password must be at least 6 characters long" });
    return;
  }

  const created: UserAccount = {
    id: `usr-${Date.now().toString(36)}`,
    name,
    company: body.company?.trim() || "",
    email,
    phone: body.phone?.trim() || "",
    passwordHash: hashPassword(password),
    role: "user",
    createdAt: new Date().toISOString().slice(0, 10),
  };

  if (isMongoConnected()) {
    const existing = await UserModel.findOne({ email }).lean();
    if (existing) {
      res
        .status(409)
        .json({ error: "An account with this email already exists" });
      return;
    }
    const doc = await UserModel.create(created);
    const token = signUserToken({ id: created.id, email: created.email });
    res
      .status(201)
      .json({ token, user: sanitizeUser(cleanDoc<UserAccount>(doc.toObject())!) });
    return;
  }

  const db = readDb();
  const users = db.users || [];
  if (users.some((u) => u.email.toLowerCase() === email)) {
    res
      .status(409)
      .json({ error: "An account with this email already exists" });
    return;
  }
  db.users = [created, ...users];
  writeDb(db);
  const token = signUserToken({ id: created.id, email: created.email });
  res.status(201).json({ token, user: sanitizeUser(created) });
});

app.post("/api/users/login", async (req, res) => {
  const body = req.body as { email?: string; password?: string };
  const email = body.email?.trim().toLowerCase() || "";
  const password = body.password || "";

  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  if (isMongoConnected()) {
    const doc = await UserModel.findOne({ email }).lean();
    const user = cleanDoc<UserAccount>(doc as Record<string, unknown> | null);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }
    const token = signUserToken({ id: user.id, email: user.email });
    res.json({ token, user: sanitizeUser(user) });
    return;
  }

  const db = readDb();
  const user = (db.users || []).find((u) => u.email.toLowerCase() === email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }
  const token = signUserToken({ id: user.id, email: user.email });
  res.json({ token, user: sanitizeUser(user) });
});

app.get("/api/users/me", requireUser, async (req: AuthRequest, res) => {
  const userId = req.user?.id;
  if (!userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  if (isMongoConnected()) {
    const doc = await UserModel.findOne({ id: userId }).lean();
    const user = cleanDoc<UserAccount>(doc as Record<string, unknown> | null);
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ user: sanitizeUser(user) });
    return;
  }

  const db = readDb();
  const user = (db.users || []).find((u) => u.id === userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json({ user: sanitizeUser(user) });
});

// ========================
// PROTECTED ADMIN ENDPOINTS
// ========================

app.get("/api/admin/products", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const prods = await ProductModel.find().sort({ createdAt: -1 }).lean();
    res.json(prods.map((p) => cleanDoc(p as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  res.json(db.products);
});

app.post("/api/admin/uploads/technical-document", requireAdmin, async (req, res) => {
  const { document, fileName, mimeType } = req.body as {
    document?: string;
    fileName?: string;
    mimeType?: string;
  };

  if (
    !document ||
    !/^data:[^;]+;base64,/i.test(document) ||
    !fileName
  ) {
    res.status(400).json({ error: "A valid document data URL is required" });
    return;
  }

  const allowedMimeTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "text/plain",
  ];
  if (mimeType && !allowedMimeTypes.includes(mimeType)) {
    res.status(400).json({ error: "Unsupported technical document format" });
    return;
  }

  if (
    !cloudinaryCredentials.cloud_name ||
    !cloudinaryCredentials.api_key ||
    !cloudinaryCredentials.api_secret
  ) {
    res.status(500).json({ error: "Cloudinary is not configured" });
    return;
  }

  try {
    const uploaded = await cloudinary.uploader.upload(document, {
      folder: process.env.CLOUDINARY_FOLDER
        ? `${process.env.CLOUDINARY_FOLDER}/technical-documents`
        : "nexolite/technical-documents",
      resource_type: "raw",
      public_id: fileName.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]/g, "-"),
    });
    res.status(201).json({ url: uploaded.secure_url });
  } catch {
    res.status(502).json({ error: "Technical document upload failed" });
  }
});

app.post("/api/admin/uploads/product-image", requireAdmin, async (req, res) => {
  const { image } = req.body as { image?: string };

  if (
    !image ||
    !/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(image)
  ) {
    res.status(400).json({ error: "A valid image data URL is required" });
    return;
  }

  if (
    !cloudinaryCredentials.cloud_name ||
    !cloudinaryCredentials.api_key ||
    !cloudinaryCredentials.api_secret
  ) {
    res.status(500).json({ error: "Cloudinary is not configured" });
    return;
  }

  try {
    const uploaded = await cloudinary.uploader.upload(image, {
      folder: process.env.CLOUDINARY_FOLDER || "nexolite/products",
      resource_type: "image",
      transformation: [
        { width: 1600, height: 1600, crop: "limit" },
        { quality: "auto", fetch_format: "auto" },
      ],
    });
    res.status(201).json({ url: uploaded.secure_url });
  } catch {
    res.status(502).json({ error: "Cloudinary upload failed" });
  }
});

app.post("/api/admin/products", requireAdmin, async (req, res) => {
  const body = req.body as Omit<Product, "id">;
  const created: Product = {
    ...body,
    id: `nx-${Date.now().toString(36)}`,
    images: body.images?.length
      ? body.images
      : [body.image || "/images/why-choose.jpg"],
    published: body.published ?? true,
    featured: body.featured ?? false,
    inStock: body.inStock ?? true,
    technicalDocuments: body.technicalDocuments ?? [],
  };

  if (isMongoConnected()) {
    const doc = await ProductModel.create(created);
    res.status(201).json(cleanDoc(doc.toObject()));
    return;
  }

  const db = readDb();
  db.products.unshift(created);
  writeDb(db);
  res.status(201).json(created);
});

app.put("/api/admin/products/:id", requireAdmin, async (req, res) => {
  if (isMongoConnected()) {
    const updated = await ProductModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: req.body },
      { new: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json(cleanDoc(updated as Record<string, unknown>));
    return;
  }

  const db = readDb();
  const idx = db.products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  db.products[idx] = { ...db.products[idx], ...req.body };
  writeDb(db);
  res.json(db.products[idx]);
});

app.delete("/api/admin/products/:id", requireAdmin, async (req, res) => {
  if (isMongoConnected()) {
    await ProductModel.deleteOne({ id: req.params.id });
    res.json({ ok: true });
    return;
  }

  const db = readDb();
  db.products = db.products.filter((p) => p.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.post("/api/admin/categories", requireAdmin, async (req, res) => {
  const { name, description, image } = req.body as {
    name: string;
    description?: string;
    image?: string;
  };
  const created = {
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    description: description || "",
    image: image || "/images/why-choose.jpg",
  };

  if (isMongoConnected()) {
    const doc = await CategoryModel.create(created);
    res.status(201).json(cleanDoc(doc.toObject()));
    return;
  }

  const db = readDb();
  db.categories.push(created);
  writeDb(db);
  res.status(201).json(created);
});

app.delete("/api/admin/categories/:id", requireAdmin, async (req, res) => {
  if (isMongoConnected()) {
    await CategoryModel.deleteOne({ id: req.params.id });
    res.json({ ok: true });
    return;
  }

  const db = readDb();
  db.categories = db.categories.filter((c) => c.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.put("/api/admin/categories/:id", requireAdmin, async (req, res) => {
  const { name, description, image } = req.body as {
    name?: string;
    description?: string;
    image?: string;
  };
  const updates: Record<string, string> = {};
  if (name !== undefined) updates.name = name;
  if (description !== undefined) updates.description = description;
  if (image !== undefined) updates.image = image;

  if (isMongoConnected()) {
    const updated = await CategoryModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: updates },
      { new: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ error: "Category not found" });
      return;
    }
    res.json(cleanDoc(updated as Record<string, unknown>));
    return;
  }

  const db = readDb();
  const idx = db.categories.findIndex((c) => c.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Category not found" });
    return;
  }
  db.categories[idx] = { ...db.categories[idx], ...updates };
  writeDb(db);
  res.json(db.categories[idx]);
});

app.post("/api/admin/brands", requireAdmin, async (req, res) => {
  const { name } = req.body as { name: string };
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" });
    if (cfg) {
      if (name && !cfg.brands.includes(name)) {
        cfg.brands.push(name);
        await cfg.save();
      }
      res.json(cfg.brands);
      return;
    }
  }

  const db = readDb();
  if (name && !db.brands.includes(name)) {
    db.brands.push(name);
    writeDb(db);
  }
  res.json(db.brands);
});

app.get("/api/admin/brands", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg) {
      res.json(cfg.brands);
      return;
    }
  }
  const db = readDb();
  res.json(db.brands);
});

app.get("/api/admin/enquiries", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const enqs = await EnquiryModel.find().sort({ savedAt: -1 }).lean();
    res.json(enqs.map((e) => cleanDoc(e as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  res.json(db.enquiries);
});

app.patch("/api/admin/enquiries/:id", requireAdmin, async (req, res) => {
  const { status, internalNotes } = req.body as Partial<Enquiry>;
  if (isMongoConnected()) {
    const updates: Partial<Enquiry> = {};
    if (status) updates.status = status;
    if (internalNotes !== undefined) updates.internalNotes = internalNotes;
    const updated = await EnquiryModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: updates },
      { new: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ error: "Enquiry not found" });
      return;
    }
    res.json(cleanDoc(updated as Record<string, unknown>));
    return;
  }

  const db = readDb();
  const idx = db.enquiries.findIndex((e) => e.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Enquiry not found" });
    return;
  }
  if (status) db.enquiries[idx].status = status;
  if (internalNotes !== undefined) db.enquiries[idx].internalNotes = internalNotes;
  writeDb(db);
  res.json(db.enquiries[idx]);
});

app.get("/api/admin/enquiries/export", requireAdmin, async (_req, res) => {
  const enqs = isMongoConnected()
    ? (await EnquiryModel.find().sort({ savedAt: -1 }).lean()).map(
        (e) => cleanDoc<Enquiry>(e as Record<string, unknown>)!
      )
    : readDb().enquiries;

  const header = "ID,Type,Name,Company,Email,Phone,Product,Quantity,Status,Date\n";
  const rows = enqs
    .map((e) =>
      [
        e.id,
        e.type,
        `"${e.name}"`,
        `"${e.company}"`,
        e.email,
        e.phone,
        `"${e.productName || ""}"`,
        `"${e.quantity}"`,
        e.status,
        e.createdAt,
      ].join(",")
    )
    .join("\n");
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=nexolite-enquiries.csv");
  res.send(header + rows);
});

app.put("/api/admin/brand", requireAdmin, async (req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" });
    if (cfg) {
      cfg.brand = { ...cfg.brand, ...req.body };
      cfg.markModified("brand");
      await cfg.save();
      res.json(cfg.brand);
      return;
    }
  }

  const db = readDb();
  db.brand = { ...db.brand, ...req.body };
  writeDb(db);
  res.json(db.brand);
});

app.get("/api/admin/hero-slides", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.heroSlides?.length) {
      res.json(cfg.heroSlides);
      return;
    }
  }
  const db = readDb();
  res.json(db.heroSlides?.length ? db.heroSlides : DEFAULT_HERO_SLIDES);
});

app.put("/api/admin/hero-slides", requireAdmin, async (req, res) => {
  const { slides } = req.body as { slides?: HeroSlide[] };
  if (!Array.isArray(slides)) {
    res.status(400).json({ error: "slides array is required" });
    return;
  }

  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" });
    if (cfg) {
      cfg.heroSlides = slides;
      cfg.markModified("heroSlides");
      await cfg.save();
      res.json(cfg.heroSlides);
      return;
    }
  }

  const db = readDb();
  db.heroSlides = slides;
  writeDb(db);
  res.json(db.heroSlides);
});

app.get("/api/admin/blogs", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const posts = await BlogModel.find().sort({ savedAt: -1 }).lean();
    res.json(posts.map((b) => cleanDoc(b as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  res.json(db.blogs?.length ? db.blogs : DEFAULT_BLOGS);
});

app.post("/api/admin/blogs", requireAdmin, async (req, res) => {
  const body = req.body as Partial<BlogPost>;
  if (!body.title || !body.content) {
    res.status(400).json({ error: "Title and content are required" });
    return;
  }
  const id = `blog-${Date.now().toString(36)}`;
  const slug =
    body.slug ||
    body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  const created: BlogPost = {
    id,
    slug: slug || id,
    title: body.title,
    category: body.category || "Industry Insights",
    excerpt: body.excerpt || body.content.slice(0, 140),
    content: body.content,
    image: body.image || "/images/hero-aviation.jpg",
    author: body.author || "NEXOLITE Editorial Team",
    readTime: body.readTime || "3 min read",
    published: body.published ?? true,
    createdAt: new Date().toISOString().slice(0, 10),
  };

  if (isMongoConnected()) {
    const doc = await BlogModel.create(created);
    res.status(201).json(cleanDoc(doc.toObject()));
    return;
  }

  const db = readDb();
  db.blogs = [created, ...(db.blogs || DEFAULT_BLOGS)];
  writeDb(db);
  res.status(201).json(created);
});

app.put("/api/admin/blogs/:id", requireAdmin, async (req, res) => {
  if (isMongoConnected()) {
    const updated = await BlogModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: req.body },
      { new: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }
    res.json(cleanDoc(updated as Record<string, unknown>));
    return;
  }

  const db = readDb();
  const list = db.blogs || DEFAULT_BLOGS;
  const idx = list.findIndex((b) => b.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }
  list[idx] = { ...list[idx], ...req.body };
  db.blogs = list;
  writeDb(db);
  res.json(list[idx]);
});

app.delete("/api/admin/blogs/:id", requireAdmin, async (req, res) => {
  if (isMongoConnected()) {
    await BlogModel.deleteOne({ id: req.params.id });
    res.json({ ok: true });
    return;
  }

  const db = readDb();
  db.blogs = (db.blogs || DEFAULT_BLOGS).filter((b) => b.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.get("/api/admin/career-page", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.careerPage) {
      res.json(cfg.careerPage);
      return;
    }
  }
  const db = readDb();
  res.json(db.careerPage || DEFAULT_CAREER_PAGE);
});

app.put("/api/admin/career-page", requireAdmin, async (req, res) => {
  const incoming = req.body as Partial<CareerPageSettings>;
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" });
    if (cfg) {
      cfg.careerPage = {
        ...(cfg.careerPage || DEFAULT_CAREER_PAGE),
        ...incoming,
      };
      cfg.markModified("careerPage");
      await cfg.save();
      res.json(cfg.careerPage);
      return;
    }
  }

  const db = readDb();
  db.careerPage = {
    ...(db.careerPage || DEFAULT_CAREER_PAGE),
    ...incoming,
  };
  writeDb(db);
  res.json(db.careerPage);
});

app.get("/api/admin/careers", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const jobs = await CareerModel.find().sort({ savedAt: -1 }).lean();
    res.json(jobs.map((j) => cleanDoc(j as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  res.json(Array.isArray(db.careers) ? db.careers : DEFAULT_CAREERS);
});

app.post("/api/admin/careers", requireAdmin, async (req, res) => {
  const body = req.body as Partial<JobOpening>;
  if (!body.title || !body.summary) {
    res.status(400).json({ error: "Role title and summary are required" });
    return;
  }
  const created: JobOpening = {
    id: `job-${Date.now().toString(36)}`,
    title: body.title.trim(),
    department: body.department?.trim() || "Sales & Procurement",
    location: body.location?.trim() || "New Delhi / Sonipat",
    type: body.type?.trim() || "Full-Time",
    experience: body.experience?.trim() || "2+ Years",
    summary: body.summary.trim(),
    requirements: Array.isArray(body.requirements)
      ? body.requirements.map((r) => r.trim()).filter(Boolean)
      : [],
    published: body.published ?? true,
    createdAt: new Date().toISOString().slice(0, 10),
  };

  if (isMongoConnected()) {
    const doc = await CareerModel.create(created);
    res.status(201).json(cleanDoc(doc.toObject()));
    return;
  }

  const db = readDb();
  const existing = Array.isArray(db.careers) ? db.careers : DEFAULT_CAREERS;
  db.careers = [created, ...existing];
  writeDb(db);
  res.status(201).json(created);
});

app.put("/api/admin/careers/:id", requireAdmin, async (req, res) => {
  const body = req.body as Partial<JobOpening>;
  const updates: Partial<JobOpening> = {};
  if (body.title !== undefined) updates.title = body.title.trim();
  if (body.department !== undefined) updates.department = body.department.trim();
  if (body.location !== undefined) updates.location = body.location.trim();
  if (body.type !== undefined) updates.type = body.type.trim();
  if (body.experience !== undefined) updates.experience = body.experience.trim();
  if (body.summary !== undefined) updates.summary = body.summary.trim();
  if (body.requirements !== undefined) {
    updates.requirements = Array.isArray(body.requirements)
      ? body.requirements.map((r) => r.trim()).filter(Boolean)
      : [];
  }
  if (body.published !== undefined) updates.published = body.published;

  if (isMongoConnected()) {
    const updated = await CareerModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: updates },
      { new: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ error: "Job posting not found" });
      return;
    }
    res.json(cleanDoc(updated as Record<string, unknown>));
    return;
  }

  const db = readDb();
  const list = Array.isArray(db.careers) ? db.careers : DEFAULT_CAREERS;
  const idx = list.findIndex((j) => j.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Job posting not found" });
    return;
  }
  list[idx] = { ...list[idx], ...updates };
  db.careers = list;
  writeDb(db);
  res.json(list[idx]);
});

app.delete("/api/admin/careers/:id", requireAdmin, async (req, res) => {
  if (isMongoConnected()) {
    await CareerModel.deleteOne({ id: req.params.id });
    res.json({ ok: true });
    return;
  }

  const db = readDb();
  const list = Array.isArray(db.careers) ? db.careers : DEFAULT_CAREERS;
  db.careers = list.filter((j) => j.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.get("/api/admin/users", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const docs = await UserModel.find().sort({ savedAt: -1 }).lean();
    res.json(
      docs.map((u) => sanitizeUser(cleanDoc<UserAccount>(u as Record<string, unknown>)!))
    );
    return;
  }

  const db = readDb();
  res.json((db.users || []).map(sanitizeUser));
});

app.get("/api/admin/users/export", requireAdmin, async (_req, res) => {
  const users = isMongoConnected()
    ? (await UserModel.find().sort({ savedAt: -1 }).lean()).map((u) =>
        sanitizeUser(cleanDoc<UserAccount>(u as Record<string, unknown>)!)
      )
    : (readDb().users || []).map(sanitizeUser);

  const header = "ID,Name,Company,Email,Phone,Joined\n";
  const rows = users
    .map((u) =>
      [
        u.id,
        `"${u.name}"`,
        `"${u.company}"`,
        u.email,
        `"${u.phone}"`,
        u.createdAt,
      ].join(",")
    )
    .join("\n");
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=nexolite-users.csv");
  res.send(header + rows);
});

app.delete("/api/admin/users/:id", requireAdmin, async (req, res) => {
  if (isMongoConnected()) {
    await UserModel.deleteOne({ id: req.params.id });
    res.json({ ok: true });
    return;
  }

  const db = readDb();
  db.users = (db.users || []).filter((u) => u.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

async function startServer() {
  await connectMongo();
  app.listen(PORT, () => {
    console.log(
      `NEXOLITE Backend API running on http://localhost:${PORT} (${
        isMongoConnected() ? "MongoDB" : "JSON fallback"
      })`
    );
  });
}

startServer();
