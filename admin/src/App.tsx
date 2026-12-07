import React, { useEffect, useState } from "react";
import {
  Box,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  FolderTree,
  Globe,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  Plus,
  Settings,
  Tag,
  Trash2,
} from "lucide-react";
import {
  API_URL,
  apiFetch,
  BrandSettings,
  CategoryInfo,
  clearToken,
  Enquiry,
  getToken,
  Product,
  setToken,
} from "./api";

type AdminTab =
  | "dashboard"
  | "products"
  | "categories"
  | "enquiries"
  | "messages"
  | "content"
  | "settings";

function AdminLogo({
  logoUrl,
  tagline,
}: {
  logoUrl?: string;
  tagline?: string;
}) {
  const src = logoUrl || "/images/truomega-logo.jpg";
  return (
    <div className="inline-flex flex-col items-start select-none">
      <div className="inline-flex items-center rounded-lg bg-white px-3 py-1.5">
        <img
          src={src}
          alt="NEXOLITE / Truomega"
          className="h-12 w-auto object-contain"
        />
      </div>
      {tagline && (
        <span className="mt-1.5 text-[11px] font-medium uppercase tracking-wider text-[#E5E7EB]">
          {tagline}
        </span>
      )}
    </div>
  );
}

export default function App() {
  const [token, setAuthToken] = useState<string | null>(() => getToken());
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");

  // Login state
  const [email, setEmail] = useState("admin@nexolite.com");
  const [password, setPassword] = useState("nexolite2026");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Data state
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryInfo[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [brandSettings, setBrandSettings] = useState<BrandSettings | null>(
    null
  );
  const [loadingData, setLoadingData] = useState(false);

  // Product Form state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [pSku, setPSku] = useState("");
  const [pName, setPName] = useState("");
  const [pBrand, setPBrand] = useState("NEXOLITE");
  const [pCategory, setPCategory] = useState("Aviation Consumables");
  const [pIndustry, setPIndustry] = useState<"Aviation" | "Automobile" | "Both">(
    "Aviation"
  );
  const [pPrice, setPPrice] = useState("");
  const [pMoq, setPMoq] = useState("");
  const [pShortDesc, setPShortDesc] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pImages, setPImages] = useState<string[]>(["/images/cat-aviation.jpg"]);
  const [pSpecsText, setPSpecsText] = useState("Grade: Industrial");
  const [pFeatured, setPFeatured] = useState(true);
  const [pPublished, setPPublished] = useState(true);

  // Category & Brand forms
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [newBrandName, setNewBrandName] = useState("");
  const [savedNotice, setSavedNotice] = useState("");

  const loadAll = async () => {
    setLoadingData(true);
    try {
      const [prods, cats, brs, enqs, brandRes] = await Promise.all([
        apiFetch<Product[]>("/api/admin/products"),
        apiFetch<CategoryInfo[]>("/api/categories"),
        apiFetch<string[]>("/api/admin/brands"),
        apiFetch<Enquiry[]>("/api/admin/enquiries"),
        apiFetch<BrandSettings>("/api/brand"),
      ]);
      setProducts(prods);
      setCategories(cats);
      setBrands(brs);
      setEnquiries(enqs);
      setBrandSettings(brandRes);
    } catch {
      setAuthToken(null);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadAll();
    }
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials");
      } else {
        setToken(data.token);
        setAuthToken(data.token);
      }
    } catch {
      setLoginError("Cannot connect to backend API at " + API_URL);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    clearToken();
    setAuthToken(null);
  };

  const openNewProduct = () => {
    setEditingProduct(null);
    setPSku("");
    setPName("");
    setPBrand(brands[0] || "NEXOLITE");
    setPCategory(categories[0]?.name || "Aviation Consumables");
    setPIndustry("Aviation");
    setPPrice("");
    setPMoq("10 units");
    setPShortDesc("");
    setPDesc("");
    setPImages(["/images/cat-aviation.jpg"]);
    setPSpecsText("Grade: Industrial");
    setPFeatured(true);
    setPPublished(true);
    setShowProductForm(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProduct(p);
    setPSku(p.sku);
    setPName(p.name);
    setPBrand(p.brand);
    setPCategory(p.category);
    setPIndustry(p.industry || "Both");
    setPPrice(p.priceRange);
    setPMoq(p.moq);
    setPShortDesc(p.shortDescription);
    setPDesc(p.description);
    setPImages(p.images?.length ? p.images : [p.image]);
    setPSpecsText(p.specs.map((s) => `${s.label}: ${s.value}`).join("\n"));
    setPFeatured(p.featured);
    setPPublished(p.published);
    setShowProductForm(true);
  };

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setPImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const specs = pSpecsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, ...rest] = line.split(":");
        return { label: label.trim(), value: rest.join(":").trim() || "-" };
      });

    const payload = {
      sku: pSku,
      name: pName,
      brand: pBrand,
      category: pCategory,
      industry: pIndustry,
      image: pImages[0] || "/images/why-choose.jpg",
      images: pImages,
      shortDescription: pShortDesc,
      description: pDesc || pShortDesc,
      priceRange: pPrice || "Request Quote",
      moq: pMoq || "1 unit",
      leadTime: "2–4 business days",
      inStock: true,
      published: pPublished,
      featured: pFeatured,
      specs,
      applications: ["Aviation & Automotive MRO"],
    };

    if (editingProduct) {
      await apiFetch(`/api/admin/products/${editingProduct.id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } else {
      await apiFetch("/api/admin/products", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    }
    setShowProductForm(false);
    await loadAll();
  };

  const handleDeleteProduct = async (id: string) => {
    await apiFetch(`/api/admin/products/${id}`, { method: "DELETE" });
    await loadAll();
  };

  const handleTogglePublish = async (p: Product) => {
    await apiFetch(`/api/admin/products/${p.id}`, {
      method: "PUT",
      body: JSON.stringify({ published: !p.published }),
    });
    await loadAll();
  };

  const handleUpdateEnquiry = async (
    id: string,
    updates: Partial<Enquiry>
  ) => {
    await apiFetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      body: JSON.stringify(updates),
    });
    await loadAll();
  };

  const handleExportCsv = async () => {
    const res = await fetch(`${API_URL}/api/admin/enquiries/export`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nexolite-enquiries.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveBrandSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandSettings) return;
    await apiFetch("/api/admin/brand", {
      method: "PUT",
      body: JSON.stringify(brandSettings),
    });
    setSavedNotice("Settings saved to shared database.");
    setTimeout(() => setSavedNotice(""), 3000);
  };

  // ========================
  // LOGIN SCREEN
  // ========================
  if (!token) {
    return (
      <div className="min-h-screen bg-[#1F2937] flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex flex-col items-center text-center">
            <AdminLogo tagline="One step shop" />
            <p className="mt-3 text-sm text-[#E5E7EB]">
              NEXOLITE Independent Admin Portal
            </p>
          </div>

          <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 shadow-sm">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#F8FAFC] border border-[#E5E7EB] text-[#1F2937]">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-[#1F2937]">
                  Administrator Sign In
                </h1>
                <p className="text-xs text-[#6B7280]">
                  Authorized NEXOLITE staff only
                </p>
              </div>
            </div>

            {loginError && (
              <div className="mb-4 rounded-md border border-[#E50914]/30 bg-[#E50914]/5 px-3.5 py-2.5 text-xs font-medium text-[#E50914]">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-medium text-[#1F2937]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotOpen((v) => !v)}
                    className="text-xs font-medium text-[#E50914] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border border-[#E5E7EB] pl-3.5 pr-10 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#1F2937]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {forgotOpen && (
                <div className="rounded-md bg-[#F8FAFC] border border-[#E5E7EB] p-3 text-xs text-[#4B5563]">
                  Contact your NEXOLITE system administrator or reset{" "}
                  <code>ADMIN_PASSWORD</code> in the backend environment.
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full rounded-md bg-[#E50914] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C80711] transition-colors disabled:opacity-60"
              >
                {loginLoading ? "Signing in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ========================
  // DASHBOARD LAYOUT
  // ========================
  const activeProducts = products.filter((p) => p.published).length;
  const featuredProducts = products.filter((p) => p.featured).length;
  const newEnquiries = enquiries.filter((e) => e.status === "New").length;

  const sidebarItems: { id: AdminTab; label: string; icon: React.ElementType }[] =
    [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "products", label: "Products", icon: Box },
      { id: "categories", label: "Categories", icon: FolderTree },
      { id: "enquiries", label: "Enquiries", icon: Inbox },
      { id: "messages", label: "Contact Messages", icon: MessageSquare },
      { id: "content", label: "Website Content", icon: Globe },
      { id: "settings", label: "Settings", icon: Settings },
    ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row">
      {/* Sidebar (#1F2937) */}
      <aside className="w-full md:w-64 bg-[#1F2937] text-white flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-white/10">
            <AdminLogo
              logoUrl={brandSettings?.darkLogoUrl}
              tagline={brandSettings?.tagline || "One step shop"}
            />
          </div>

          <nav className="p-3 space-y-1">
            {sidebarItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#E50914] text-white"
                      : "text-[#E5E7EB] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 rounded-md px-3.5 py-2 text-xs font-medium text-[#E5E7EB] hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 overflow-x-hidden">
        {loadingData && (
          <p className="text-xs text-[#6B7280] mb-4">Syncing with backend...</p>
        )}

        {/* DASHBOARD OVERVIEW */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <h1 className="text-2xl font-bold text-[#1F2937]">
              Dashboard Overview
            </h1>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: "Total Products", value: products.length },
                { label: "Active Products", value: activeProducts },
                { label: "Featured Products", value: featuredProducts },
                { label: "Total Enquiries", value: enquiries.length },
                {
                  label: "New Enquiries",
                  value: newEnquiries,
                  highlight: true,
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border border-[#E5E7EB] bg-white p-5"
                >
                  <p className="text-xs font-medium text-[#6B7280]">
                    {kpi.label}
                  </p>
                  <p
                    className={`mt-1 text-2xl font-bold ${
                      kpi.highlight ? "text-[#E50914]" : "text-[#1F2937]"
                    }`}
                  >
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-[#E5E7EB] bg-white">
              <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#1F2937]">
                  Recent Enquiries
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("enquiries")}
                  className="text-xs font-semibold text-[#E50914] hover:underline"
                >
                  View All
                </button>
              </div>
              <div className="divide-y divide-[#E5E7EB]">
                {enquiries.slice(0, 5).map((enq) => (
                  <div
                    key={enq.id}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1F2937]">
                        {enq.name} &bull;{" "}
                        <span className="font-normal text-[#6B7280]">
                          {enq.company}
                        </span>
                      </p>
                      <p className="text-xs text-[#4B5563]">
                        {enq.productName} ({enq.quantity})
                      </p>
                    </div>
                    <span className="inline-flex items-center rounded bg-[#F8FAFC] border border-[#E5E7EB] px-2.5 py-1 text-xs font-semibold text-[#1F2937]">
                      {enq.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS MANAGEMENT */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-[#1F2937]">
                Product Management
              </h1>
              <button
                type="button"
                onClick={openNewProduct}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#E50914] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C80711]"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </div>

            {showProductForm && (
              <form
                onSubmit={handleSaveProduct}
                className="rounded-lg border border-[#E5E7EB] bg-white p-6 space-y-4"
              >
                <h2 className="text-base font-semibold text-[#1F2937]">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    required
                    value={pSku}
                    onChange={(e) => setPSku(e.target.value)}
                    placeholder="SKU"
                    className="rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  />
                  <input
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    placeholder="Product Name"
                    className="rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  />
                  <select
                    value={pBrand}
                    onChange={(e) => setPBrand(e.target.value)}
                    className="rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  >
                    {brands.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={pIndustry}
                    onChange={(e) =>
                      setPIndustry(
                        e.target.value as "Aviation" | "Automobile" | "Both"
                      )
                    }
                    className="rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  >
                    <option value="Aviation">Aviation</option>
                    <option value="Automobile">Automobile</option>
                    <option value="Both">Both Industries</option>
                  </select>
                  <input
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    placeholder="Price Range"
                    className="rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  />
                  <input
                    value={pMoq}
                    onChange={(e) => setPMoq(e.target.value)}
                    placeholder="MOQ"
                    className="rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  />
                </div>

                <input
                  required
                  value={pShortDesc}
                  onChange={(e) => setPShortDesc(e.target.value)}
                  placeholder="Short Description"
                  className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                />

                <textarea
                  rows={3}
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  placeholder="Full Product Description"
                  className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                />

                <textarea
                  rows={3}
                  value={pSpecsText}
                  onChange={(e) => setPSpecsText(e.target.value)}
                  placeholder="Technical Specifications (Label: Value per line)"
                  className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                />

                <div className="space-y-3">
                  <label className="block text-xs font-medium text-[#1F2937]">
                    Product Images ({pImages.length})
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {pImages.map((imgSrc, idx) => (
                      <div
                        key={idx}
                        className="relative h-20 w-24 rounded-lg border border-[#E5E7EB] overflow-hidden bg-[#F8FAFC]"
                      >
                        <img
                          src={imgSrc}
                          alt={`Product ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setPImages((prev) =>
                              prev.filter((_, i) => i !== idx)
                            )
                          }
                          className="absolute top-1 right-1 h-5 w-5 rounded-full bg-[#1F2937]/80 text-white text-xs flex items-center justify-center hover:bg-[#E50914]"
                          title="Remove image"
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                    <label className="h-20 w-28 rounded-lg border-2 border-dashed border-[#E5E7EB] hover:border-[#E50914] bg-[#F8FAFC] flex flex-col items-center justify-center cursor-pointer text-xs font-medium text-[#4B5563] hover:text-[#E50914] transition-colors">
                      <Plus className="h-4 w-4 mb-1" />
                      Upload
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleProductImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={pFeatured}
                      onChange={(e) => setPFeatured(e.target.checked)}
                    />
                    Featured Product
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={pPublished}
                      onChange={(e) => setPPublished(e.target.checked)}
                    />
                    Published
                  </label>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="rounded-md bg-[#E50914] px-5 py-2 text-xs font-semibold text-white hover:bg-[#C80711]"
                  >
                    Save Product
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowProductForm(false)}
                    className="rounded-md border border-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#1F2937]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="rounded-lg border border-[#E5E7EB] bg-white overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] border-b border-[#E5E7EB] text-xs font-semibold uppercase text-[#6B7280]">
                  <tr>
                    <th className="px-5 py-3">SKU</th>
                    <th className="px-5 py-3">Product</th>
                    <th className="px-5 py-3">Category</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td className="px-5 py-3.5 text-xs text-[#6B7280]">
                        {p.sku}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-[#1F2937]">
                        {p.name}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#4B5563]">
                        {p.category}
                      </td>
                      <td className="px-5 py-3.5">
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(p)}
                          className={`rounded px-2.5 py-1 text-xs font-semibold ${
                            p.published
                              ? "bg-[#1F2937] text-white"
                              : "bg-[#F8FAFC] text-[#6B7280] border border-[#E5E7EB]"
                          }`}
                        >
                          {p.published ? "Published" : "Draft"}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditProduct(p)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#1F2937] hover:underline"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#E50914] hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CATEGORIES */}
        {activeTab === "categories" && (
          <div className="space-y-6 max-w-3xl">
            <h1 className="text-2xl font-bold text-[#1F2937]">Categories</h1>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await apiFetch("/api/admin/categories", {
                  method: "POST",
                  body: JSON.stringify({
                    name: newCatName,
                    description: newCatDesc,
                  }),
                });
                setNewCatName("");
                setNewCatDesc("");
                await loadAll();
              }}
              className="rounded-lg border border-[#E5E7EB] bg-white p-5 space-y-3"
            >
              <input
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="New Category Name"
                className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
              />
              <input
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="Short Description"
                className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-md bg-[#E50914] px-4 py-2 text-xs font-semibold text-white"
              >
                Add Category
              </button>
            </form>

            <div className="rounded-lg border border-[#E5E7EB] bg-white divide-y divide-[#E5E7EB]">
              {categories.map((c) => (
                <div
                  key={c.id}
                  className="p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1F2937]">
                      {c.name}
                    </p>
                    <p className="text-xs text-[#6B7280]">{c.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await apiFetch(`/api/admin/categories/${c.id}`, {
                        method: "DELETE",
                      });
                      await loadAll();
                    }}
                    className="text-xs font-medium text-[#E50914]"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENQUIRIES & CONTACT MESSAGES */}
        {(activeTab === "enquiries" || activeTab === "messages") && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-[#1F2937]">
                {activeTab === "messages"
                  ? "Contact Messages"
                  : "Product Enquiries"}
              </h1>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1F2937] px-4 py-2 text-xs font-semibold text-white hover:bg-[#111827]"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </button>
            </div>

            <div className="space-y-4">
              {enquiries
                .filter((e) =>
                  activeTab === "messages" ? e.type === "contact" : true
                )
                .map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-lg border border-[#E5E7EB] bg-white p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-[#E50914]">
                          {enq.id} &bull; {enq.createdAt}
                        </p>
                        <h3 className="text-base font-semibold text-[#1F2937]">
                          {enq.name}{" "}
                          <span className="font-normal text-[#6B7280]">
                            ({enq.company || "Direct"})
                          </span>
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4B5563]">
                          <span>
                            <strong className="text-[#1F2937]">Email:</strong>{" "}
                            {enq.email}
                          </span>
                          <span>
                            <strong className="text-[#1F2937]">Phone:</strong>{" "}
                            {enq.phone || "Not provided"}
                          </span>
                          <span>
                            <strong className="text-[#1F2937]">Product:</strong>{" "}
                            {enq.productName || "General Enquiry"}
                          </span>
                          <span>
                            <strong className="text-[#1F2937]">Qty:</strong>{" "}
                            {enq.quantity}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={`mailto:${enq.email}`}
                          className="inline-flex items-center gap-1 rounded border border-[#E5E7EB] px-2.5 py-1.5 text-xs font-medium text-[#1F2937]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Email
                        </a>
                        {enq.phone && (
                          <a
                            href={`tel:${enq.phone}`}
                            className="inline-flex items-center gap-1 rounded border border-[#E5E7EB] px-2.5 py-1.5 text-xs font-medium text-[#1F2937]"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            Call
                          </a>
                        )}
                        <select
                          value={enq.status}
                          onChange={(e) =>
                            handleUpdateEnquiry(enq.id, {
                              status: e.target.value as Enquiry["status"],
                            })
                          }
                          className="rounded border border-[#E5E7EB] px-2.5 py-1.5 text-xs font-semibold text-[#1F2937]"
                        >
                          <option value="New">New</option>
                          <option value="In Review">In Review</option>
                          <option value="Quoted">Quoted</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </div>
                    </div>

                    <p className="text-sm text-[#4B5563] bg-[#F8FAFC] p-3 rounded border border-[#E5E7EB]">
                      {enq.message}
                    </p>

                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-[#6B7280] shrink-0" />
                      <input
                        type="text"
                        defaultValue={enq.internalNotes}
                        onBlur={(e) =>
                          handleUpdateEnquiry(enq.id, {
                            internalNotes: e.target.value,
                          })
                        }
                        placeholder="Add internal team note (auto-saves on blur)..."
                        className="w-full rounded border border-[#E5E7EB] px-3 py-1.5 text-xs text-[#1F2937]"
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* WEBSITE CONTENT & SETTINGS */}
        {(activeTab === "content" || activeTab === "settings") &&
          brandSettings && (
            <form
              onSubmit={handleSaveBrandSettings}
              className="rounded-lg border border-[#E5E7EB] bg-white p-6 sm:p-8 max-w-3xl space-y-5"
            >
              <h1 className="text-xl font-bold text-[#1F2937]">
                {activeTab === "content"
                  ? "Website Content & Company Info"
                  : "Brand & Logo Settings"}
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1">
                    Legal Company Name
                  </label>
                  <input
                    value={brandSettings.companyName}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        companyName: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1">
                    Tagline
                  </label>
                  <input
                    value={brandSettings.tagline}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        tagline: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1">
                    Contact Email
                  </label>
                  <input
                    value={brandSettings.contactEmail}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        contactEmail: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1">
                    Phone
                  </label>
                  <input
                    value={brandSettings.contactPhone}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        contactPhone: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1">
                    WhatsApp
                  </label>
                  <input
                    value={brandSettings.whatsapp}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        whatsapp: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1">
                  Business Address
                </label>
                <input
                  value={brandSettings.address}
                  onChange={(e) =>
                    setBrandSettings({
                      ...brandSettings,
                      address: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1">
                  Registered Address
                </label>
                <input
                  value={brandSettings.registeredAddress}
                  onChange={(e) =>
                    setBrandSettings({
                      ...brandSettings,
                      registeredAddress: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="rounded-md bg-[#E50914] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C80711]"
                >
                  Save Changes
                </button>
                {savedNotice && (
                  <span className="text-xs font-semibold text-[#1F2937]">
                    {savedNotice}
                  </span>
                )}
              </div>
            </form>
          )}
      </main>
    </div>
  );
}
