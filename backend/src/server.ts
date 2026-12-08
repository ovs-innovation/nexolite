import cors from "cors";
import express from "express";
import { readDb, writeDb, Product, Enquiry } from "./db.js";
import { requireAdmin, signAdminToken } from "./middleware/auth.js";

const app = express();
const PORT = Number(process.env.PORT || 4000);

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
  res.json({ status: "ok", service: "nexolite-backend" });
});

// ========================
// PUBLIC ENDPOINTS
// ========================

app.get("/api/brand", (_req, res) => {
  const db = readDb();
  res.json(db.brand);
});

app.get("/api/categories", (_req, res) => {
  const db = readDb();
  res.json(db.categories);
});

app.get("/api/products", (_req, res) => {
  const db = readDb();
  res.json(db.products.filter((p) => p.published));
});

app.get("/api/products/:id", (req, res) => {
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

app.post("/api/enquiries", (req, res) => {
  const db = readDb();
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

// ========================
// PROTECTED ADMIN ENDPOINTS
// ========================

app.get("/api/admin/products", requireAdmin, (_req, res) => {
  const db = readDb();
  res.json(db.products);
});

app.post("/api/admin/products", requireAdmin, (req, res) => {
  const db = readDb();
  const body = req.body as Omit<Product, "id">;
  const created: Product = {
    ...body,
    id: `nx-${Date.now().toString(36)}`,
    images: body.images?.length ? body.images : [body.image || "/images/why-choose.jpg"],
    published: body.published ?? true,
    featured: body.featured ?? false,
    inStock: body.inStock ?? true,
  };
  db.products.unshift(created);
  writeDb(db);
  res.status(201).json(created);
});

app.put("/api/admin/products/:id", requireAdmin, (req, res) => {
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

app.delete("/api/admin/products/:id", requireAdmin, (req, res) => {
  const db = readDb();
  db.products = db.products.filter((p) => p.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.post("/api/admin/categories", requireAdmin, (req, res) => {
  const db = readDb();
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
  db.categories.push(created);
  writeDb(db);
  res.status(201).json(created);
});

app.delete("/api/admin/categories/:id", requireAdmin, (req, res) => {
  const db = readDb();
  db.categories = db.categories.filter((c) => c.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.post("/api/admin/brands", requireAdmin, (req, res) => {
  const db = readDb();
  const { name } = req.body as { name: string };
  if (name && !db.brands.includes(name)) {
    db.brands.push(name);
    writeDb(db);
  }
  res.json(db.brands);
});

app.get("/api/admin/brands", requireAdmin, (_req, res) => {
  const db = readDb();
  res.json(db.brands);
});

app.get("/api/admin/enquiries", requireAdmin, (_req, res) => {
  const db = readDb();
  res.json(db.enquiries);
});

app.patch("/api/admin/enquiries/:id", requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.enquiries.findIndex((e) => e.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Enquiry not found" });
    return;
  }
  const { status, internalNotes } = req.body as Partial<Enquiry>;
  if (status) db.enquiries[idx].status = status;
  if (internalNotes !== undefined) db.enquiries[idx].internalNotes = internalNotes;
  writeDb(db);
  res.json(db.enquiries[idx]);
});

app.get("/api/admin/enquiries/export", requireAdmin, (_req, res) => {
  const db = readDb();
  const header = "ID,Type,Name,Company,Email,Phone,Product,Quantity,Status,Date\n";
  const rows = db.enquiries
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

app.put("/api/admin/brand", requireAdmin, (req, res) => {
  const db = readDb();
  db.brand = { ...db.brand, ...req.body };
  writeDb(db);
  res.json(db.brand);
});

app.listen(PORT, () => {
  console.log(`NEXOLITE Backend API running on http://localhost:${PORT}`);
});
