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
  AboutPageSettings,
  DEFAULT_ABOUT_PAGE,
  ContactPageSettings,
  DEFAULT_CONTACT_PAGE,
  DistributorSettings,
  DEFAULT_DISTRIBUTORS,
  HomeSectionsSettings,
  DEFAULT_HOME_SECTIONS,
  UserAccount,
  OtpRecord,
  PartnershipApplication,
  PartnerType,
  RegisteredPartner,
} from "./db.js";
import {
  sendEnquiryNotificationEmail,
  sendOtpEmail,
  sendPartnershipApplicationEmail,
} from "./mailer.js";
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
  OtpModel,
  PartnershipApplicationModel,
  ProductModel,
  RegisteredPartnerModel,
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
  "http://localhost:3000,http://localhost:3001,http://localhost:3002,http://localhost:3003,http://localhost:5174"
)
  .split(",")
  .map((o) => o.trim());

const LOCAL_DEV_ORIGIN_RE = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        ALLOWED_ORIGINS.includes(origin) ||
        LOCAL_DEV_ORIGIN_RE.test(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "25mb" }));

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "nexolite-backend",
    database: isMongoConnected() ? "mongodb" : "json",
  });
});

function parseCloudinaryDocumentUrl(rawUrl: string): {
  resourceType: "raw" | "image" | "video";
  deliveryType: string;
  publicId: string;
  format: string;
} | null {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }
  if (
    parsed.hostname !== "res.cloudinary.com" ||
    !cloudinaryCredentials.cloud_name
  ) {
    return null;
  }
  const parts = parsed.pathname.split("/").filter(Boolean);
  if (parts.length < 4 || parts[0] !== cloudinaryCredentials.cloud_name) {
    return null;
  }
  const resourceType = parts[1];
  if (
    resourceType !== "raw" &&
    resourceType !== "image" &&
    resourceType !== "video"
  ) {
    return null;
  }
  const deliveryType = parts[2];
  let rest = parts.slice(3);
  if (rest.length > 1 && /^v\d+$/.test(rest[0])) {
    rest = rest.slice(1);
  }
  const joined = decodeURIComponent(rest.join("/"));
  if (!joined) return null;

  if (resourceType === "raw") {
    return { resourceType, deliveryType, publicId: joined, format: "" };
  }
  const dotIdx = joined.lastIndexOf(".");
  if (dotIdx > 0) {
    return {
      resourceType,
      deliveryType,
      publicId: joined.slice(0, dotIdx),
      format: joined.slice(dotIdx + 1),
    };
  }
  return { resourceType, deliveryType, publicId: joined, format: "" };
}

app.get("/api/documents/download", async (req, res) => {
  const rawUrl = typeof req.query.url === "string" ? req.query.url.trim() : "";
  const requestedName =
    typeof req.query.name === "string" ? req.query.name.trim() : "";
  const forceDownload =
    req.query.download === "1" || req.query.download === "true";

  if (!rawUrl) {
    res.status(400).json({ error: "Document URL is required" });
    return;
  }

  const parsed = parseCloudinaryDocumentUrl(rawUrl);
  if (!parsed) {
    res.status(400).json({ error: "Invalid Cloudinary document URL" });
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
    const signedUrl = cloudinary.utils.private_download_url(
      parsed.publicId,
      parsed.format,
      {
        resource_type: parsed.resourceType,
        type: parsed.deliveryType,
        attachment: false,
      }
    );

    const upstream = await fetch(signedUrl);
    if (!upstream.ok) {
      res.status(upstream.status).json({ error: "Unable to fetch document" });
      return;
    }

    const fallbackFileName =
      parsed.publicId.split("/").pop() ||
      `technical-document${parsed.format ? `.${parsed.format}` : ".pdf"}`;
    let safeFileName =
      (requestedName || fallbackFileName)
        .replace(/[\r\n"\\/]+/g, "-")
        .trim() || "technical-document.pdf";

    const fallbackExt = fallbackFileName.match(/\.[A-Za-z0-9]+$/)?.[0] ||
      (parsed.format ? `.${parsed.format}` : "");
    if (fallbackExt && !/\.[A-Za-z0-9]+$/.test(safeFileName)) {
      safeFileName += fallbackExt;
    }

    const contentType =
      upstream.headers.get("content-type") ||
      (safeFileName.toLowerCase().endsWith(".pdf")
        ? "application/pdf"
        : "application/octet-stream");

    const arrayBuffer = await upstream.arrayBuffer();
    res.setHeader("Content-Type", contentType);
    res.setHeader(
      "Content-Disposition",
      `${forceDownload ? "attachment" : "inline"}; filename="${safeFileName}"`
    );
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(Buffer.from(arrayBuffer));
  } catch {
    res.status(502).json({ error: "Failed to download technical document" });
  }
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

app.get("/api/about-page", async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.aboutPage) {
      res.json({ ...DEFAULT_ABOUT_PAGE, ...cfg.aboutPage });
      return;
    }
  }
  const db = readDb();
  res.json({ ...DEFAULT_ABOUT_PAGE, ...(db.aboutPage || {}) });
});

app.get("/api/contact-page", async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.contactPage) {
      res.json({ ...DEFAULT_CONTACT_PAGE, ...cfg.contactPage });
      return;
    }
  }
  const db = readDb();
  res.json({ ...DEFAULT_CONTACT_PAGE, ...(db.contactPage || {}) });
});

app.get("/api/distributors", async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.distributors) {
      const merged: DistributorSettings = {
        ...DEFAULT_DISTRIBUTORS,
        ...(cfg.distributors as Partial<DistributorSettings>),
      };
      res.json({
        ...merged,
        items: (merged.items || []).filter((i) => i.active !== false),
      });
      return;
    }
  }
  const db = readDb();
  const merged = { ...DEFAULT_DISTRIBUTORS, ...(db.distributors || {}) };
  res.json({
    ...merged,
    items: (merged.items || []).filter((i) => i.active !== false),
  });
});

app.get("/api/home-sections", async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.homeSections) {
      res.json({
        ...DEFAULT_HOME_SECTIONS,
        ...(cfg.homeSections as Partial<HomeSectionsSettings>),
      });
      return;
    }
  }
  const db = readDb();
  res.json({ ...DEFAULT_HOME_SECTIONS, ...(db.homeSections || {}) });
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
    try {
      await sendEnquiryNotificationEmail(created);
    } catch (err) {
      console.error("Failed to send enquiry email:", err);
    }
    res.status(201).json(cleanDoc(doc.toObject()));
    return;
  }

  const db = readDb();
  db.enquiries.unshift(created);
  writeDb(db);
  try {
    await sendEnquiryNotificationEmail(created);
  } catch (err) {
    console.error("Failed to send enquiry email:", err);
  }
  res.status(201).json(created);
});

app.post("/api/partners/apply", async (req, res) => {
  const body = req.body as Partial<PartnershipApplication>;
  const name = body.name?.trim() || "";
  const address = body.address?.trim() || "";
  const mobile = body.mobile?.trim() || "";
  const partnerType: PartnerType | null =
    body.partnerType === "Distributorship" || body.partnerType === "Dealership"
      ? body.partnerType
      : null;

  if (!name || !address || !mobile || !partnerType) {
    res.status(400).json({
      error:
        "Name, address, mobile number, and partner type (Distributorship or Dealership) are required.",
    });
    return;
  }

  const created: PartnershipApplication = {
    id: `PTR-${Math.floor(1050 + Math.random() * 8900)}`,
    name,
    address,
    mobile,
    partnerType,
    email: body.email?.trim() || "",
    notes: body.notes?.trim() || "",
    status: "new",
    createdAt: new Date().toISOString().slice(0, 10),
  };

  let saved: PartnershipApplication = created;
  if (isMongoConnected()) {
    const doc = await PartnershipApplicationModel.create(created);
    saved = cleanDoc<PartnershipApplication>(doc.toObject()) || created;
  } else {
    const db = readDb();
    db.partnershipApplications = [created, ...(db.partnershipApplications || [])];
    writeDb(db);
  }

  let emailSent = false;
  try {
    await sendPartnershipApplicationEmail(created);
    emailSent = true;
  } catch (err) {
    console.error("Failed to send partnership application email:", err);
  }

  res.status(201).json({ ...saved, emailSent });
});

app.get("/api/registered-partners", async (_req, res) => {
  if (isMongoConnected()) {
    const docs = await RegisteredPartnerModel.find()
      .sort({ savedAt: -1 })
      .lean();
    res.json(docs.map((d) => cleanDoc(d as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  res.json(db.registeredPartners || []);
});

app.get("/api/admin/registered-partners", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const docs = await RegisteredPartnerModel.find()
      .sort({ savedAt: -1 })
      .lean();
    res.json(docs.map((d) => cleanDoc(d as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  res.json(db.registeredPartners || []);
});

app.post("/api/admin/registered-partners", requireAdmin, async (req, res) => {
  const body = req.body as Partial<RegisteredPartner>;
  const name = body.name?.trim() || "";
  const partnerType: PartnerType =
    body.partnerType === "Dealership" ? "Dealership" : "Distributorship";

  if (!name) {
    res.status(400).json({ error: "Partner / Distributor name is required" });
    return;
  }

  const created: RegisteredPartner = {
    id: `RPT-${Date.now().toString(36)}`,
    name,
    partnerType,
    address: body.address?.trim() || "",
    mobile: body.mobile?.trim() || "",
    createdAt: new Date().toISOString().slice(0, 10),
  };

  if (isMongoConnected()) {
    const doc = await RegisteredPartnerModel.create(created);
    res.status(201).json(cleanDoc(doc.toObject()));
    return;
  }

  const db = readDb();
  db.registeredPartners = [created, ...(db.registeredPartners || [])];
  writeDb(db);
  res.status(201).json(created);
});

app.delete(
  "/api/admin/registered-partners/:id",
  requireAdmin,
  async (req, res) => {
    if (isMongoConnected()) {
      await RegisteredPartnerModel.deleteOne({ id: req.params.id });
      res.json({ ok: true });
      return;
    }

    const db = readDb();
    db.registeredPartners = (db.registeredPartners || []).filter(
      (p) => p.id !== req.params.id
    );
    writeDb(db);
    res.json({ ok: true });
  }
);

app.get("/api/admin/partners", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const docs = await PartnershipApplicationModel.find()
      .sort({ savedAt: -1 })
      .lean();
    res.json(docs.map((d) => cleanDoc(d as Record<string, unknown>)));
    return;
  }
  const db = readDb();
  res.json(db.partnershipApplications || []);
});

app.patch("/api/admin/partners/:id", requireAdmin, async (req, res) => {
  const status = req.body?.status as PartnershipApplication["status"] | undefined;
  const allowedStatuses: PartnershipApplication["status"][] = [
    "new",
    "reviewed",
    "approved",
    "rejected",
  ];
  if (!status || !allowedStatuses.includes(status)) {
    res.status(400).json({ error: "Invalid application status" });
    return;
  }

  if (isMongoConnected()) {
    const updated = await PartnershipApplicationModel.findOneAndUpdate(
      { id: req.params.id },
      { status },
      { new: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ error: "Application not found" });
      return;
    }
    res.json(cleanDoc(updated as Record<string, unknown>));
    return;
  }

  const db = readDb();
  const list = db.partnershipApplications || [];
  const idx = list.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Application not found" });
    return;
  }
  list[idx] = { ...list[idx], status };
  db.partnershipApplications = list;
  writeDb(db);
  res.json(list[idx]);
});

app.delete("/api/admin/partners/:id", requireAdmin, async (req, res) => {
  if (isMongoConnected()) {
    await PartnershipApplicationModel.deleteOne({ id: req.params.id });
    res.json({ ok: true });
    return;
  }

  const db = readDb();
  db.partnershipApplications = (db.partnershipApplications || []).filter(
    (p) => p.id !== req.params.id
  );
  writeDb(db);
  res.json({ ok: true });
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

const OTP_HMAC_SECRET =
  process.env.JWT_SECRET || "nexolite-dev-secret-2026";
const OTP_TTL_MS = 10 * 60 * 1000;

function hashOtp(email: string, purpose: "login" | "register", code: string): string {
  return crypto
    .createHmac("sha256", OTP_HMAC_SECRET)
    .update(`${email.toLowerCase()}:${purpose}:${code}`)
    .digest("hex");
}

function verifyOtpHash(
  email: string,
  purpose: "login" | "register",
  code: string,
  expectedHash: string
): boolean {
  const actual = Buffer.from(hashOtp(email, purpose, code), "hex");
  const expected = Buffer.from(expectedHash, "hex");
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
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

app.post("/api/users/request-otp", async (req, res) => {
  const body = req.body as { email?: string; purpose?: string };
  const email = body.email?.trim().toLowerCase() || "";
  const purpose = body.purpose === "register" ? "register" : "login";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: "Please provide a valid email address" });
    return;
  }

  if (isMongoConnected()) {
    const existing = await UserModel.findOne({ email }).lean();
    if (purpose === "register" && existing) {
      res
        .status(409)
        .json({ error: "An account with this email already exists. Please sign in." });
      return;
    }
    if (purpose === "login" && !existing) {
      res
        .status(404)
        .json({ error: "No account found with this email. Please register first." });
      return;
    }
  } else {
    const db = readDb();
    const existing = (db.users || []).find(
      (u) => u.email.toLowerCase() === email
    );
    if (purpose === "register" && existing) {
      res
        .status(409)
        .json({ error: "An account with this email already exists. Please sign in." });
      return;
    }
    if (purpose === "login" && !existing) {
      res
        .status(404)
        .json({ error: "No account found with this email. Please register first." });
      return;
    }
  }

  const code = crypto.randomInt(100000, 1000000).toString();
  const record: OtpRecord = {
    email,
    purpose,
    codeHash: hashOtp(email, purpose, code),
    expiresAt: Date.now() + OTP_TTL_MS,
    attempts: 0,
  };

  if (isMongoConnected()) {
    await OtpModel.findOneAndUpdate(
      { email, purpose },
      { $set: record },
      { upsert: true, new: true }
    );
  } else {
    const db = readDb();
    const filtered = (db.otpCodes || []).filter(
      (o) => !(o.email.toLowerCase() === email && o.purpose === purpose)
    );
    db.otpCodes = [record, ...filtered];
    writeDb(db);
  }

  try {
    await sendOtpEmail({ to: email, code, purpose });
    res.json({ ok: true, message: "Verification code sent to your email." });
  } catch (err) {
    console.error("OTP email send failed:", err);
    res.status(502).json({
      error: "Could not send verification email. Please verify email configuration.",
    });
  }
});

app.post("/api/users/verify-otp", async (req, res) => {
  const body = req.body as {
    email?: string;
    otp?: string;
    purpose?: string;
    name?: string;
    company?: string;
    phone?: string;
  };
  const email = body.email?.trim().toLowerCase() || "";
  const otp = (body.otp || "").replace(/\s+/g, "");
  const purpose = body.purpose === "register" ? "register" : "login";

  if (!email || !/^\d{6}$/.test(otp)) {
    res
      .status(400)
      .json({ error: "Valid email and 6-digit verification code are required" });
    return;
  }

  if (isMongoConnected()) {
    const doc = await OtpModel.findOne({ email, purpose });
    if (!doc) {
      res.status(401).json({
        error: "No verification code requested or code expired. Please resend.",
      });
      return;
    }
    if (doc.expiresAt < Date.now()) {
      await OtpModel.deleteOne({ _id: doc._id });
      res.status(401).json({ error: "Verification code expired. Please request a new one." });
      return;
    }
    if (doc.attempts >= 5) {
      await OtpModel.deleteOne({ _id: doc._id });
      res.status(429).json({ error: "Too many invalid attempts. Request a new code." });
      return;
    }
    if (!verifyOtpHash(email, purpose, otp, doc.codeHash)) {
      doc.attempts += 1;
      await doc.save();
      res.status(401).json({ error: "Invalid verification code." });
      return;
    }
    await OtpModel.deleteOne({ _id: doc._id });

    if (purpose === "register") {
      const name = body.name?.trim() || "";
      if (!name) {
        res.status(400).json({ error: "Full name is required to register" });
        return;
      }
      const existing = await UserModel.findOne({ email }).lean();
      if (existing) {
        const user = cleanDoc<UserAccount>(existing as Record<string, unknown>)!;
        const token = signUserToken({ id: user.id, email: user.email });
        res.json({ token, user: sanitizeUser(user) });
        return;
      }
      const created: UserAccount = {
        id: `usr-${Date.now().toString(36)}`,
        name,
        company: body.company?.trim() || "",
        email,
        phone: body.phone?.trim() || "",
        passwordHash: "",
        role: "user",
        createdAt: new Date().toISOString().slice(0, 10),
      };
      const userDoc = await UserModel.create(created);
      const token = signUserToken({ id: created.id, email: created.email });
      res.status(201).json({
        token,
        user: sanitizeUser(cleanDoc<UserAccount>(userDoc.toObject())!),
      });
      return;
    }

    const userDoc = await UserModel.findOne({ email }).lean();
    const user = cleanDoc<UserAccount>(userDoc as Record<string, unknown> | null);
    if (!user) {
      res.status(404).json({ error: "Account not found. Please register first." });
      return;
    }
    const token = signUserToken({ id: user.id, email: user.email });
    res.json({ token, user: sanitizeUser(user) });
    return;
  }

  // JSON fallback
  const db = readDb();
  const codes = db.otpCodes || [];
  const idx = codes.findIndex(
    (o) => o.email.toLowerCase() === email && o.purpose === purpose
  );
  if (idx === -1) {
    res.status(401).json({
      error: "No verification code requested or code expired. Please resend.",
    });
    return;
  }
  const record = codes[idx];
  if (record.expiresAt < Date.now()) {
    db.otpCodes = codes.filter((_, i) => i !== idx);
    writeDb(db);
    res.status(401).json({ error: "Verification code expired. Please request a new one." });
    return;
  }
  if (record.attempts >= 5) {
    db.otpCodes = codes.filter((_, i) => i !== idx);
    writeDb(db);
    res.status(429).json({ error: "Too many invalid attempts. Request a new code." });
    return;
  }
  if (!verifyOtpHash(email, purpose, otp, record.codeHash)) {
    codes[idx] = { ...record, attempts: record.attempts + 1 };
    db.otpCodes = codes;
    writeDb(db);
    res.status(401).json({ error: "Invalid verification code." });
    return;
  }

  db.otpCodes = codes.filter((_, i) => i !== idx);

  if (purpose === "register") {
    const name = body.name?.trim() || "";
    if (!name) {
      writeDb(db);
      res.status(400).json({ error: "Full name is required to register" });
      return;
    }
    const users = db.users || [];
    const existing = users.find((u) => u.email.toLowerCase() === email);
    if (existing) {
      writeDb(db);
      const token = signUserToken({ id: existing.id, email: existing.email });
      res.json({ token, user: sanitizeUser(existing) });
      return;
    }
    const created: UserAccount = {
      id: `usr-${Date.now().toString(36)}`,
      name,
      company: body.company?.trim() || "",
      email,
      phone: body.phone?.trim() || "",
      passwordHash: "",
      role: "user",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    db.users = [created, ...users];
    writeDb(db);
    const token = signUserToken({ id: created.id, email: created.email });
    res.status(201).json({ token, user: sanitizeUser(created) });
    return;
  }

  writeDb(db);
  const user = (db.users || []).find((u) => u.email.toLowerCase() === email);
  if (!user) {
    res.status(404).json({ error: "Account not found. Please register first." });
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
    const extMatch = fileName.match(/\.[A-Za-z0-9]+$/);
    const ext = extMatch ? extMatch[0].toLowerCase() : "";
    const base =
      fileName.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]/g, "-") || "doc";
    const uploaded = await cloudinary.uploader.upload(document, {
      folder: process.env.CLOUDINARY_FOLDER
        ? `${process.env.CLOUDINARY_FOLDER}/technical-documents`
        : "nexolite/technical-documents",
      resource_type: "raw",
      public_id: `${base}-${Date.now().toString(36)}${ext}`,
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
    category: (body.category || "Adhesives").trim(),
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
  const cleanName = name?.trim();
  const updates: Record<string, string> = {};
  if (cleanName !== undefined) updates.name = cleanName;
  if (description !== undefined) updates.description = description;
  if (image !== undefined) updates.image = image;

  if (isMongoConnected()) {
    const existing = await CategoryModel.findOne({ id: req.params.id }).lean();
    if (!existing) {
      res.status(404).json({ error: "Category not found" });
      return;
    }
    const updated = await CategoryModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: updates },
      { new: true }
    ).lean();
    if (cleanName && (existing as { name?: string }).name !== cleanName) {
      await ProductModel.updateMany(
        { category: (existing as { name: string }).name },
        { $set: { category: cleanName } }
      );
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
  const previousName = db.categories[idx].name;
  db.categories[idx] = { ...db.categories[idx], ...updates };
  if (cleanName && previousName !== cleanName) {
    db.products = db.products.map((p) =>
      p.category === previousName ? { ...p, category: cleanName } : p
    );
  }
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

app.get("/api/admin/about-page", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.aboutPage) {
      res.json({ ...DEFAULT_ABOUT_PAGE, ...cfg.aboutPage });
      return;
    }
  }
  const db = readDb();
  res.json({ ...DEFAULT_ABOUT_PAGE, ...(db.aboutPage || {}) });
});

app.put("/api/admin/about-page", requireAdmin, async (req, res) => {
  const incoming = req.body as Partial<AboutPageSettings>;
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" });
    if (cfg) {
      cfg.aboutPage = {
        ...DEFAULT_ABOUT_PAGE,
        ...(cfg.aboutPage || {}),
        ...incoming,
      };
      cfg.markModified("aboutPage");
      await cfg.save();
      res.json(cfg.aboutPage);
      return;
    }
  }

  const db = readDb();
  db.aboutPage = {
    ...DEFAULT_ABOUT_PAGE,
    ...(db.aboutPage || {}),
    ...incoming,
  };
  writeDb(db);
  res.json(db.aboutPage);
});

app.get("/api/admin/contact-page", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.contactPage) {
      res.json({ ...DEFAULT_CONTACT_PAGE, ...cfg.contactPage });
      return;
    }
  }
  const db = readDb();
  res.json({ ...DEFAULT_CONTACT_PAGE, ...(db.contactPage || {}) });
});

app.put("/api/admin/contact-page", requireAdmin, async (req, res) => {
  const incoming = req.body as Partial<ContactPageSettings>;
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" });
    if (cfg) {
      cfg.contactPage = {
        ...DEFAULT_CONTACT_PAGE,
        ...(cfg.contactPage || {}),
        ...incoming,
      };
      cfg.markModified("contactPage");
      await cfg.save();
      res.json(cfg.contactPage);
      return;
    }
  }

  const db = readDb();
  db.contactPage = {
    ...DEFAULT_CONTACT_PAGE,
    ...(db.contactPage || {}),
    ...incoming,
  };
  writeDb(db);
  res.json(db.contactPage);
});

app.get("/api/admin/distributors", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.distributors) {
      res.json({ ...DEFAULT_DISTRIBUTORS, ...cfg.distributors });
      return;
    }
  }
  const db = readDb();
  res.json({ ...DEFAULT_DISTRIBUTORS, ...(db.distributors || {}) });
});

app.put("/api/admin/distributors", requireAdmin, async (req, res) => {
  const incoming = req.body as Partial<DistributorSettings>;
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" });
    if (cfg) {
      cfg.distributors = {
        ...DEFAULT_DISTRIBUTORS,
        ...(cfg.distributors || {}),
        ...incoming,
      };
      cfg.markModified("distributors");
      await cfg.save();
      res.json(cfg.distributors);
      return;
    }
  }

  const db = readDb();
  db.distributors = {
    ...DEFAULT_DISTRIBUTORS,
    ...(db.distributors || {}),
    ...incoming,
  };
  writeDb(db);
  res.json(db.distributors);
});

app.get("/api/admin/home-sections", requireAdmin, async (_req, res) => {
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" }).lean();
    if (cfg?.homeSections) {
      res.json({
        ...DEFAULT_HOME_SECTIONS,
        ...(cfg.homeSections as Partial<HomeSectionsSettings>),
      });
      return;
    }
  }
  const db = readDb();
  res.json({ ...DEFAULT_HOME_SECTIONS, ...(db.homeSections || {}) });
});

app.put("/api/admin/home-sections", requireAdmin, async (req, res) => {
  const incoming = req.body as Partial<HomeSectionsSettings>;
  if (isMongoConnected()) {
    const cfg = await SiteConfigModel.findOne({ key: "default" });
    if (cfg) {
      cfg.homeSections = {
        ...DEFAULT_HOME_SECTIONS,
        ...(cfg.homeSections || {}),
        ...incoming,
      };
      cfg.markModified("homeSections");
      await cfg.save();
      res.json(cfg.homeSections);
      return;
    }
  }

  const db = readDb();
  db.homeSections = {
    ...DEFAULT_HOME_SECTIONS,
    ...(db.homeSections || {}),
    ...incoming,
  };
  writeDb(db);
  res.json(db.homeSections);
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
