import React, { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Box,
  Briefcase,
  Building2,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  FolderTree,
  Handshake,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  AboutPageSettings,
  API_URL,
  apiFetch,
  BlogPost,
  BrandSettings,
  CareerPageSettings,
  CategoryInfo,
  clearToken,
  ContactPageSettings,
  DistributorSettings,
  Enquiry,
  getToken,
  HeroSlide,
  HomeSectionsSettings,
  JobOpening,
  PartnershipApplication,
  Product,
  RegisteredPartner,
  RegisteredUser,
  resolveDocumentUrl,
  setToken,
} from "./api";
import { AboutPageEditor } from "./AboutPageEditor";
import { ContactPageEditor } from "./ContactPageEditor";
import { DistributorsEditor } from "./DistributorsEditor";
import { HomeSectionsEditor } from "./HomeSectionsEditor";
import { PartnersManager } from "./PartnersManager";

type AdminTab =
  | "dashboard"
  | "hero"
  | "distributors"
  | "homeSections"
  | "about"
  | "contact"
  | "products"
  | "categories"
  | "blogs"
  | "careers"
  | "partners"
  | "enquiries"
  | "users"
  | "website";

type ProductIndustry = Product["industry"];

function AdminLogo({
  logoUrl,
  variant = "dark",
  size = "md",
}: {
  logoUrl?: string;
  tagline?: string;
  variant?: "light" | "dark";
  size?: "md" | "lg";
}) {
  // light = dark wordmark for light backgrounds; dark = white wordmark for dark backgrounds
  const fallback =
    variant === "light" ? "/images/logo-light.png" : "/images/logo-dark.png";
  const src =
    !logoUrl ||
    logoUrl === "/images/nexolite-brand-logo.jpg" ||
    logoUrl === "/images/logo.png" ||
    logoUrl === "/images/logo-light.png" ||
    logoUrl === "/images/logo-dark.png"
      ? fallback
      : logoUrl;
  const heightClass = size === "lg" ? "h-[72px] sm:h-20" : "h-11 sm:h-12";

  return (
    <div className="inline-flex select-none">
      <img
        src={src}
        alt="NEXOLITE"
        onError={(e) => {
          const target = e.currentTarget;
          if (!target.src.endsWith(fallback)) {
            target.src = fallback;
          }
        }}
        className={`${heightClass} w-auto object-contain`}
      />
    </div>
  );
}

function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-[#111317]">{title}</h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-sm text-[#4E535E]">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-black/10 bg-white px-6 py-10 text-center">
      <p className="text-sm font-semibold text-[#111317]">{title}</p>
      {description ? (
        <p className="mt-1 text-sm text-[#7C828E]">{description}</p>
      ) : null}
    </div>
  );
}

function StatusBadge({ status }: { status: Enquiry["status"] }) {
  const styles: Record<Enquiry["status"], string> = {
    New: "bg-[#FFF6EC] text-[#C2410C] border-[#FDBA74]",
    "In Review": "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]",
    Quoted: "bg-[#ECFDF3] text-[#15803D] border-[#86EFAC]",
    Closed: "bg-[#F4F5F7] text-[#7C828E] border-[#E2E5EC]",
  };
  return (
    <span
      className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function App() {
  const [token, setAuthToken] = useState<string | null>(() => getToken());
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [productCategoryFilter, setProductCategoryFilter] = useState("All");
  const [enquirySearch, setEnquirySearch] = useState("");
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<
    "All" | Enquiry["status"]
  >("All");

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
  const [users, setUsers] = useState<RegisteredUser[]>([]);
  const [userSearch, setUserSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<RegisteredUser | null>(null);
  const [aboutPage, setAboutPage] = useState<AboutPageSettings | null>(null);
  const [aboutSaving, setAboutSaving] = useState(false);
  const [aboutSavedNotice, setAboutSavedNotice] = useState("");
  const [contactPage, setContactPage] = useState<ContactPageSettings | null>(
    null,
  );
  const [contactSaving, setContactSaving] = useState(false);
  const [contactSavedNotice, setContactSavedNotice] = useState("");
  const [distributors, setDistributors] =
    useState<DistributorSettings | null>(null);
  const [distSaving, setDistSaving] = useState(false);
  const [distSavedNotice, setDistSavedNotice] = useState("");
  const [homeSections, setHomeSections] =
    useState<HomeSectionsSettings | null>(null);
  const [homeSaving, setHomeSaving] = useState(false);
  const [homeSavedNotice, setHomeSavedNotice] = useState("");
  const [registeredPartners, setRegisteredPartners] = useState<
    RegisteredPartner[]
  >([]);
  const [partnerApplications, setPartnerApplications] = useState<
    PartnershipApplication[]
  >([]);
  const [brandSettings, setBrandSettings] = useState<BrandSettings | null>(
    null,
  );
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [heroSavedNotice, setHeroSavedNotice] = useState("");
  const [heroUploadingId, setHeroUploadingId] = useState<string | null>(null);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [bTitle, setBTitle] = useState("");
  const [bCategory, setBCategory] = useState("Compliance & Quality");
  const [bAuthor, setBAuthor] = useState("NEXOLITE Editorial Team");
  const [bReadTime, setBReadTime] = useState("4 min read");
  const [bExcerpt, setBExcerpt] = useState("");
  const [bContent, setBContent] = useState("");
  const [bImage, setBImage] = useState("/images/hero-aviation.jpg");
  const [bPublished, setBPublished] = useState(true);
  const [bUploading, setBUploading] = useState(false);

  // Careers state
  const [careers, setCareers] = useState<JobOpening[]>([]);
  const [careerPage, setCareerPage] = useState<CareerPageSettings | null>(null);
  const [careerPageUploading, setCareerPageUploading] = useState(false);
  const [careerPageSavedNotice, setCareerPageSavedNotice] = useState("");
  const [showCareerForm, setShowCareerForm] = useState(false);
  const [editingCareer, setEditingCareer] = useState<JobOpening | null>(null);
  const [cTitle, setCTitle] = useState("");
  const [cDepartment, setCDepartment] = useState("Sales & Procurement");
  const [cLocation, setCLocation] = useState("New Delhi / Sonipat");
  const [cType, setCType] = useState("Full-Time");
  const [cExperience, setCExperience] = useState("2–5 Years");
  const [cSummary, setCSummary] = useState("");
  const [cRequirementsText, setCRequirementsText] = useState("");
  const [cPublished, setCPublished] = useState(true);
  const [careerFormError, setCareerFormError] = useState("");
  const [loadingData, setLoadingData] = useState(false);

  // Product Form state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [pSku, setPSku] = useState("");
  const [pName, setPName] = useState("");
  const [pBrand, setPBrand] = useState("NEXOLITE");
  const [pCategory, setPCategory] = useState("Adhesives");
  const [pIndustry, setPIndustry] =
    useState<ProductIndustry>("All Aircraft");
  const [pPrice, setPPrice] = useState("");
  const [pMoq, setPMoq] = useState("");
  const [pLeadTime, setPLeadTime] = useState("2–4 business days");
  const [pShortDesc, setPShortDesc] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pImages, setPImages] = useState<string[]>([
    "/images/company-intro.jpg",
  ]);
  const [pSpecsText, setPSpecsText] = useState("");
  const [pApplicationsText, setPApplicationsText] = useState("");
  const [pTechnicalDocuments, setPTechnicalDocuments] = useState<
    { name: string; url: string }[]
  >([]);
  const [pDocumentUploading, setPDocumentUploading] = useState(false);
  const [pInStock, setPInStock] = useState(true);
  const [pFeatured, setPFeatured] = useState(true);
  const [pPublished, setPPublished] = useState(true);
  const [productFormError, setProductFormError] = useState("");
  const [categoryFormError, setCategoryFormError] = useState("");
  const [websiteFormError, setWebsiteFormError] = useState("");

  // Category & Brand forms
  const [editingCategory, setEditingCategory] = useState<CategoryInfo | null>(
    null,
  );
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [newCatImage, setNewCatImage] = useState(
    "/images/prod-cat-adhesives.jpg",
  );
  const [catUploading, setCatUploading] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");

  const goToTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
    if (tab === "enquiries") {
      setEnquirySearch("");
      setEnquiryStatusFilter("All");
    }
  };

  const loadAll = async () => {
    setLoadingData(true);
    try {
      const [
        prods,
        cats,
        brs,
        enqs,
        brandRes,
        slidesRes,
        blogsRes,
        careersRes,
        careerPageRes,
        usersRes,
        aboutPageRes,
        contactPageRes,
        distRes,
        homeSectionsRes,
        regPartnersRes,
        partnerAppsRes,
      ] = await Promise.all([
        apiFetch<Product[]>("/api/admin/products"),
        apiFetch<CategoryInfo[]>("/api/categories"),
        apiFetch<string[]>("/api/admin/brands"),
        apiFetch<Enquiry[]>("/api/admin/enquiries"),
        apiFetch<BrandSettings>("/api/brand"),
        apiFetch<HeroSlide[]>("/api/admin/hero-slides"),
        apiFetch<BlogPost[]>("/api/admin/blogs"),
        apiFetch<JobOpening[]>("/api/admin/careers"),
        apiFetch<CareerPageSettings>("/api/admin/career-page"),
        apiFetch<RegisteredUser[]>("/api/admin/users"),
        apiFetch<AboutPageSettings>("/api/admin/about-page"),
        apiFetch<ContactPageSettings>("/api/admin/contact-page"),
        apiFetch<DistributorSettings>("/api/admin/distributors"),
        apiFetch<HomeSectionsSettings>("/api/admin/home-sections"),
        apiFetch<RegisteredPartner[]>("/api/admin/registered-partners"),
        apiFetch<PartnershipApplication[]>("/api/admin/partners"),
      ]);
      setProducts(prods);
      setCategories(cats);
      setBrands(brs);
      setEnquiries(enqs);
      setBrandSettings(brandRes);
      setHeroSlides(slidesRes);
      setBlogs(blogsRes);
      setCareers(careersRes);
      setCareerPage(careerPageRes);
      setUsers(usersRes);
      setAboutPage(aboutPageRes);
      setContactPage(contactPageRes);
      setDistributors(distRes);
      setHomeSections(homeSectionsRes);
      setRegisteredPartners(regPartnersRes);
      setPartnerApplications(partnerAppsRes);
    } catch {
      setAuthToken(null);
    } finally {
      setLoadingData(false);
    }
  };

  const handleSaveAboutPage = async () => {
    if (!aboutPage) return;
    setAboutSaving(true);
    try {
      const cleaned: AboutPageSettings = {
        ...aboutPage,
        heroBullets: aboutPage.heroBullets.map((b) => b.trim()).filter(Boolean),
        pillars: aboutPage.pillars.map((p) => ({
          ...p,
          bullets: p.bullets.map((b) => b.trim()).filter(Boolean),
        })),
      };
      const updated = await apiFetch<AboutPageSettings>(
        "/api/admin/about-page",
        {
          method: "PUT",
          body: JSON.stringify(cleaned),
        },
      );
      setAboutPage(updated);
      setAboutSavedNotice("Saved to website!");
      setTimeout(() => setAboutSavedNotice(""), 3000);
    } finally {
      setAboutSaving(false);
    }
  };

  const handleSaveContactPage = async () => {
    if (!contactPage) return;
    setContactSaving(true);
    try {
      const cleaned: ContactPageSettings = {
        ...contactPage,
        heroBadges: contactPage.heroBadges.map((b) => b.trim()).filter(Boolean),
      };
      const updated = await apiFetch<ContactPageSettings>(
        "/api/admin/contact-page",
        {
          method: "PUT",
          body: JSON.stringify(cleaned),
        },
      );
      setContactPage(updated);
      setContactSavedNotice("Saved to website!");
      setTimeout(() => setContactSavedNotice(""), 3000);
    } finally {
      setContactSaving(false);
    }
  };

  const handleSaveDistributors = async () => {
    if (!distributors) return;
    setDistSaving(true);
    try {
      const updated = await apiFetch<DistributorSettings>(
        "/api/admin/distributors",
        {
          method: "PUT",
          body: JSON.stringify(distributors),
        },
      );
      setDistributors(updated);
      setDistSavedNotice("Saved to website!");
      setTimeout(() => setDistSavedNotice(""), 3000);
    } finally {
      setDistSaving(false);
    }
  };

  const handleSaveHomeSections = async () => {
    if (!homeSections) return;
    setHomeSaving(true);
    try {
      const updated = await apiFetch<HomeSectionsSettings>(
        "/api/admin/home-sections",
        {
          method: "PUT",
          body: JSON.stringify(homeSections),
        },
      );
      setHomeSections(updated);
      setHomeSavedNotice("Saved to website!");
      setTimeout(() => setHomeSavedNotice(""), 3000);
    } finally {
      setHomeSaving(false);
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
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setLoginError("Enter a valid email.");
      return;
    }
    if (!password || password.length < 6) {
      setLoginError("Password must be at least 6 characters.");
      return;
    }
    setLoginLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, password }),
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
    setPCategory(categories[0]?.name || "Adhesives");
    setPIndustry("All Aircraft");
    setPPrice("");
    setPMoq("1 unit");
    setPLeadTime("2–4 business days");
    setPShortDesc("");
    setPDesc("");
    setPImages(["/images/company-intro.jpg"]);
    setPSpecsText("");
    setPApplicationsText("");
    setPTechnicalDocuments([]);
    setPInStock(true);
    setPFeatured(false);
    setPPublished(true);
    setProductFormError("");
    setShowProductForm(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProduct(p);
    setPSku(p.sku);
    setPName(p.name);
    setPBrand(p.brand);
    setPCategory(p.category);
    setPIndustry(p.industry || "All Aircraft");
    setPPrice(p.priceRange);
    setPMoq(p.moq);
    setPLeadTime(p.leadTime || "2–4 business days");
    setPShortDesc(p.shortDescription);
    setPDesc(p.description);
    setPImages(p.images?.length ? p.images : [p.image]);
    setPSpecsText(p.specs.map((s) => `${s.label}: ${s.value}`).join("\n"));
    setPApplicationsText((p.applications || []).join("\n"));
    setPTechnicalDocuments(p.technicalDocuments || []);
    setPInStock(p.inStock !== false);
    setPFeatured(p.featured);
    setPPublished(p.published);
    setProductFormError("");
    setShowProductForm(true);
  };

  const [pUploading, setPUploading] = useState(false);

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setPUploading(true);
    let remaining = files.length;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = typeof reader.result === "string" ? reader.result : "";
        if (dataUrl) {
          try {
            const res = await apiFetch<{ url: string }>(
              "/api/admin/uploads/product-image",
              {
                method: "POST",
                body: JSON.stringify({ image: dataUrl }),
              },
            );
            setPImages((prev) => [...prev, res.url]);
          } catch {
            setPImages((prev) => [...prev, dataUrl]);
          }
        }
        remaining -= 1;
        if (remaining <= 0) setPUploading(false);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleTechnicalDocumentUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setPDocumentUploading(true);
    let remaining = files.length;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = typeof reader.result === "string" ? reader.result : "";
        if (dataUrl) {
          try {
            const res = await apiFetch<{ url: string }>(
              "/api/admin/uploads/technical-document",
              {
                method: "POST",
                body: JSON.stringify({
                  document: dataUrl,
                  fileName: file.name,
                  mimeType: file.type,
                }),
              },
            );
            setPTechnicalDocuments((prev) => [
              ...prev,
              { name: file.name, url: res.url },
            ]);
          } catch (err) {
            setProductFormError(
              err instanceof Error
                ? err.message
                : `Could not upload ${file.name}.`,
            );
          }
        }
        remaining -= 1;
        if (remaining <= 0) setPDocumentUploading(false);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setProductFormError("");

    const sku = pSku.trim();
    const name = pName.trim();
    const shortDesc = pShortDesc.trim();
    const price = pPrice.trim();
    const moq = pMoq.trim();
    const leadTime = pLeadTime.trim();

    if (!sku) {
      setProductFormError("SKU is required.");
      return;
    }
    if (!/^[A-Za-z0-9][A-Za-z0-9\-/ ]{1,40}$/.test(sku)) {
      setProductFormError("SKU should be 2–40 characters (letters, numbers, - /).");
      return;
    }
    if (!name || name.length < 3) {
      setProductFormError("Product name must be at least 3 characters.");
      return;
    }
    if (!pCategory) {
      setProductFormError("Select a category.");
      return;
    }
    if (!shortDesc || shortDesc.length < 10) {
      setProductFormError("Short description must be at least 10 characters.");
      return;
    }
    if (!price) {
      setProductFormError("Price is required (use ₹, e.g. ₹1,00,000 – ₹1,50,000 / unit).");
      return;
    }
    if (!price.includes("₹") && !/quote/i.test(price)) {
      setProductFormError("Use ₹ in price, or write Request Quote.");
      return;
    }
    if (!moq) {
      setProductFormError("MOQ is required.");
      return;
    }
    if (!leadTime) {
      setProductFormError("Lead time is required.");
      return;
    }
    if (!pImages.length) {
      setProductFormError("Add at least one product image.");
      return;
    }

    const specs = pSpecsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, ...rest] = line.split(":");
        return { label: label.trim(), value: rest.join(":").trim() || "-" };
      });

    const applications = pApplicationsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      sku,
      name,
      brand: pBrand,
      category: pCategory,
      industry: pIndustry,
      image: pImages[0],
      images: pImages,
      shortDescription: shortDesc,
      description: pDesc.trim() || shortDesc,
      priceRange: price,
      moq,
      leadTime,
      inStock: pInStock,
      published: pPublished,
      featured: pFeatured,
      specs,
      applications,
      technicalDocuments: pTechnicalDocuments,
    };

    try {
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
    } catch (err) {
      setProductFormError(
        err instanceof Error ? err.message : "Could not save product.",
      );
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm("Delete this product? This cannot be undone.")) return;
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

  const handleToggleStock = async (p: Product) => {
    await apiFetch(`/api/admin/products/${p.id}`, {
      method: "PUT",
      body: JSON.stringify({ inStock: !p.inStock }),
    });
    await loadAll();
  };

  const handleUpdateEnquiry = async (id: string, updates: Partial<Enquiry>) => {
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

  const handleExportUsersCsv = async () => {
    const res = await fetch(`${API_URL}/api/admin/users/export`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nexolite-users.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm("Delete this registered user account?")) return;
    await apiFetch(`/api/admin/users/${id}`, { method: "DELETE" });
    if (selectedUser?.id === id) setSelectedUser(null);
    await loadAll();
  };

  const handleSaveHeroSlides = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/api/admin/hero-slides", {
      method: "PUT",
      body: JSON.stringify({ slides: heroSlides }),
    });
    setHeroSavedNotice("Hero slider saved.");
    setTimeout(() => setHeroSavedNotice(""), 3000);
  };

  const handleHeroImageUpload = (
    slideId: string,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setHeroUploadingId(slideId);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        setHeroUploadingId(null);
        return;
      }
      try {
        const res = await apiFetch<{ url: string }>(
          "/api/admin/uploads/product-image",
          {
            method: "POST",
            body: JSON.stringify({ image: dataUrl }),
          },
        );
        setHeroSlides((prev) =>
          prev.map((s) => (s.id === slideId ? { ...s, image: res.url } : s)),
        );
      } catch {
        setHeroSlides((prev) =>
          prev.map((s) => (s.id === slideId ? { ...s, image: dataUrl } : s)),
        );
      } finally {
        setHeroUploadingId(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const openNewBlog = () => {
    setEditingBlog(null);
    setBTitle("");
    setBCategory("Compliance & Quality");
    setBAuthor("NEXOLITE Editorial Team");
    setBReadTime("4 min read");
    setBExcerpt("");
    setBContent("");
    setBImage("/images/hero-aviation.jpg");
    setBPublished(true);
    setShowBlogForm(true);
  };

  const openEditBlog = (b: BlogPost) => {
    setEditingBlog(b);
    setBTitle(b.title);
    setBCategory(b.category);
    setBAuthor(b.author);
    setBReadTime(b.readTime);
    setBExcerpt(b.excerpt);
    setBContent(b.content);
    setBImage(b.image);
    setBPublished(b.published);
    setShowBlogForm(true);
  };

  const handleBlogImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        setBUploading(false);
        return;
      }
      try {
        const res = await apiFetch<{ url: string }>(
          "/api/admin/uploads/product-image",
          {
            method: "POST",
            body: JSON.stringify({ image: dataUrl }),
          },
        );
        setBImage(res.url);
      } catch {
        setBImage(dataUrl);
      } finally {
        setBUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: bTitle.trim(),
      category: bCategory.trim() || "Industry Insights",
      author: bAuthor.trim() || "NEXOLITE Editorial Team",
      readTime: bReadTime.trim() || "3 min read",
      excerpt: bExcerpt.trim() || bContent.trim().slice(0, 140),
      content: bContent.trim(),
      image: bImage || "/images/hero-aviation.jpg",
      published: bPublished,
    };
    if (editingBlog) {
      await apiFetch(`/api/admin/blogs/${editingBlog.id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } else {
      await apiFetch("/api/admin/blogs", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    }
    setShowBlogForm(false);
    await loadAll();
  };

  const handleDeleteBlog = async (id: string) => {
    if (!window.confirm("Delete this blog post?")) return;
    await apiFetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
    await loadAll();
  };

  const handleToggleBlogPublish = async (b: BlogPost) => {
    await apiFetch(`/api/admin/blogs/${b.id}`, {
      method: "PUT",
      body: JSON.stringify({ published: !b.published }),
    });
    await loadAll();
  };

  const openNewCareer = () => {
    setEditingCareer(null);
    setCTitle("");
    setCDepartment("Sales & Procurement");
    setCLocation("New Delhi / Sonipat");
    setCType("Full-Time");
    setCExperience("2–5 Years");
    setCSummary("");
    setCRequirementsText("");
    setCPublished(true);
    setCareerFormError("");
    setShowCareerForm(true);
  };

  const openEditCareer = (job: JobOpening) => {
    setEditingCareer(job);
    setCTitle(job.title);
    setCDepartment(job.department);
    setCLocation(job.location);
    setCType(job.type);
    setCExperience(job.experience);
    setCSummary(job.summary);
    setCRequirementsText((job.requirements || []).join("\n"));
    setCPublished(job.published !== false);
    setCareerFormError("");
    setShowCareerForm(true);
  };

  const handleSaveCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    setCareerFormError("");
    const title = cTitle.trim();
    const summary = cSummary.trim();
    if (!title) {
      setCareerFormError("Role title is required.");
      return;
    }
    if (!summary) {
      setCareerFormError("Role summary is required.");
      return;
    }
    const payload = {
      title,
      department: cDepartment.trim() || "Sales & Procurement",
      location: cLocation.trim() || "New Delhi / Sonipat",
      type: cType.trim() || "Full-Time",
      experience: cExperience.trim() || "2+ Years",
      summary,
      requirements: cRequirementsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      published: cPublished,
    };

    if (editingCareer) {
      await apiFetch(`/api/admin/careers/${editingCareer.id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } else {
      await apiFetch("/api/admin/careers", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    }
    setShowCareerForm(false);
    await loadAll();
  };

  const handleDeleteCareer = async (id: string) => {
    if (!window.confirm("Delete this career posting?")) return;
    await apiFetch(`/api/admin/careers/${id}`, { method: "DELETE" });
    await loadAll();
  };

  const handleToggleCareerPublish = async (job: JobOpening) => {
    await apiFetch(`/api/admin/careers/${job.id}`, {
      method: "PUT",
      body: JSON.stringify({ published: !job.published }),
    });
    await loadAll();
  };

  const handleCareerPageImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCareerPageUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        setCareerPageUploading(false);
        return;
      }
      try {
        const res = await apiFetch<{ url: string }>(
          "/api/admin/uploads/product-image",
          {
            method: "POST",
            body: JSON.stringify({ image: dataUrl }),
          },
        );
        setCareerPage((prev) => (prev ? { ...prev, heroImage: res.url } : prev));
      } catch {
        setCareerPage((prev) => (prev ? { ...prev, heroImage: dataUrl } : prev));
      } finally {
        setCareerPageUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCareerPage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!careerPage) return;
    await apiFetch("/api/admin/career-page", {
      method: "PUT",
      body: JSON.stringify(careerPage),
    });
    setCareerPageSavedNotice("Careers page header saved");
    setTimeout(() => setCareerPageSavedNotice(""), 2500);
    await loadAll();
  };

  const handleCategoryImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCatUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        setCatUploading(false);
        return;
      }
      try {
        const res = await apiFetch<{ url: string }>(
          "/api/admin/uploads/product-image",
          {
            method: "POST",
            body: JSON.stringify({ image: dataUrl }),
          },
        );
        setNewCatImage(res.url);
      } catch {
        setNewCatImage(dataUrl);
      } finally {
        setCatUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBrandSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandSettings) return;
    setWebsiteFormError("");

    const companyName = brandSettings.companyName.trim();
    const email = brandSettings.contactEmail.trim();
    const phone = brandSettings.contactPhone.trim();
    const whatsapp = brandSettings.whatsapp.trim();
    const address = brandSettings.address.trim();
    const registeredAddress = brandSettings.registeredAddress.trim();

    if (!companyName) {
      setWebsiteFormError("Company name is required.");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setWebsiteFormError("Enter a valid email.");
      return;
    }
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      setWebsiteFormError("Enter a valid phone number.");
      return;
    }
    if (!whatsapp || whatsapp.replace(/\D/g, "").length < 10) {
      setWebsiteFormError("Enter a valid WhatsApp number.");
      return;
    }
    if (!address) {
      setWebsiteFormError("Business address is required.");
      return;
    }
    if (!registeredAddress) {
      setWebsiteFormError("Registered address is required.");
      return;
    }

    const cleaned = {
      ...brandSettings,
      companyName,
      contactPerson: (brandSettings.contactPerson || "").trim(),
      tagline: brandSettings.tagline.trim(),
      contactEmail: email,
      contactPhone: phone,
      whatsapp,
      address,
      registeredAddress,
      lightLogoUrl: brandSettings.lightLogoUrl.trim(),
      darkLogoUrl: brandSettings.darkLogoUrl.trim(),
    };

    try {
      await apiFetch("/api/admin/brand", {
        method: "PUT",
        body: JSON.stringify(cleaned),
      });
      setBrandSettings(cleaned);
      setSavedNotice("Saved.");
      setTimeout(() => setSavedNotice(""), 3000);
    } catch (err) {
      setWebsiteFormError(
        err instanceof Error ? err.message : "Could not save.",
      );
    }
  };

  // ========================
  // LOGIN SCREEN
  // ========================
  if (!token) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <header className="border-b border-black/[0.06]">
          <div className="mx-auto flex h-[72px] max-w-[1380px] items-center px-4 sm:px-6 lg:px-10">
            <AdminLogo variant="light" />
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center px-4 py-10">
          <div className="w-full max-w-[400px]">
            <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#111317]">
              Admin sign in
            </h1>
            <p className="mt-1.5 text-sm text-[#4E535E]">
              Enter your email and password to continue.
            </p>

            {loginError && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="admin-label" htmlFor="admin-email">
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="admin-label mb-0" htmlFor="admin-password">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotOpen((v) => !v)}
                    className="text-xs font-medium text-[#EA580C] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="admin-input pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7C828E] hover:text-[#111317]"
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
                <div className="rounded-xl bg-[#F4F5F7] border border-black/[0.06] p-3 text-xs text-[#4E535E]">
                  Contact your admin or reset{" "}
                  <code>ADMIN_PASSWORD</code> in the backend environment.
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full rounded-xl bg-[#EA580C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#C2410C] transition-colors disabled:opacity-60"
              >
                {loginLoading ? "Signing in..." : "Login"}
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  // ========================
  // DASHBOARD LAYOUT
  // ========================
  const activeProducts = products.filter((p) => p.published).length;
  const featuredProducts = products.filter((p) => p.featured).length;
  const newEnquiries = enquiries.filter((e) => e.status === "New").length;
  const filteredProducts = products.filter((p) => {
    const matchesCat =
      productCategoryFilter === "All" ||
      (p.category || "").trim().toLowerCase() ===
        productCategoryFilter.trim().toLowerCase();
    if (!matchesCat) return false;
    const q = productSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const sidebarItems: {
    id: AdminTab;
    label: string;
    icon: React.ElementType;
    badge?: number;
  }[] = [
    { id: "dashboard", label: "Home", icon: LayoutDashboard },
    { id: "hero", label: "Hero Slider", icon: Images },
    { id: "distributors", label: "Brands", icon: Award },
    { id: "homeSections", label: "Home Sections", icon: Sparkles },
    { id: "about", label: "About Page", icon: FileText },
    { id: "contact", label: "Contact Page", icon: Phone },
    { id: "products", label: "Products", icon: Box },
    { id: "categories", label: "Categories", icon: FolderTree },
    { id: "blogs", label: "Blogs", icon: BookOpen },
    { id: "careers", label: "Careers", icon: Briefcase },
    {
      id: "partners",
      label: "Our Partners",
      icon: Handshake,
      badge: registeredPartners.length || undefined,
    },
    {
      id: "enquiries",
      label: "Enquiries",
      icon: Inbox,
      badge: newEnquiries || undefined,
    },
    {
      id: "users",
      label: "Users",
      icon: Users,
      badge: users.length || undefined,
    },
    { id: "website", label: "Website", icon: Settings },
  ];

  const sidebar = (
    <aside className="w-full md:fixed md:inset-y-0 md:left-0 md:h-screen md:min-h-0 md:w-64 overflow-y-auto bg-[#111317] text-white flex flex-col justify-between shrink-0">
      <div>
        <div className="p-5 border-b border-white/10">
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
                onClick={() => goToTab(item.id)}
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#EA580C] text-white"
                    : "text-[#E2E5EC] hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge ? (
                  <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[11px] font-semibold">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-white/10">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-[#E2E5EC] hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#F4F5F7] flex flex-col md:flex-row">
      <div className="md:hidden flex items-center justify-between gap-3 border-b border-black/[0.06] bg-white px-4 py-3">
        <AdminLogo variant="light" />
        <button
          type="button"
          onClick={() => setMobileNavOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.08] text-[#111317]"
          aria-label="Toggle menu"
        >
          {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`${mobileNavOpen ? "block" : "hidden"} md:block md:w-64 md:shrink-0`}
      >
        {sidebar}
      </div>

      <main className="flex-1 p-5 sm:p-6 lg:p-10 overflow-x-hidden">
        {loadingData && (
          <p className="mb-4 text-sm text-[#7C828E]">Loading latest data...</p>
        )}

        {activeTab === "hero" && (
          <form onSubmit={handleSaveHeroSlides} className="space-y-6 max-w-4xl">
            <PageHeader
              title="Hero Slider"
              description="Manage homepage banner slides, headlines, CTA links, and background photography."
              action={
                <button
                  type="button"
                  onClick={() =>
                    setHeroSlides((prev) => [
                      ...prev,
                      {
                        id: `slide-${Date.now().toString(36)}`,
                        title: "Certified Aerospace & Industrial",
                        highlight: "Consumables",
                        subtitle:
                          "Dependable quality and rapid dispatch for airlines, MROs, and fleets.",
                        ctaText: "See Our Products",
                        ctaLink: "/products",
                        image: "/images/hero-aviation.jpg",
                        active: true,
                      },
                    ])
                  }
                  className="admin-btn-primary inline-flex items-center gap-1.5"
                >
                  <Plus className="h-4 w-4" />
                  Add slide
                </button>
              }
            />

            <div className="space-y-4">
              {heroSlides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className="rounded-2xl border border-black/[0.08] bg-white p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-3">
                    <span className="text-sm font-semibold text-[#111317]">
                      Slide #{idx + 1}
                    </span>
                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111317]">
                        <input
                          type="checkbox"
                          checked={slide.active}
                          onChange={(e) =>
                            setHeroSlides((prev) =>
                              prev.map((s) =>
                                s.id === slide.id
                                  ? { ...s, active: e.target.checked }
                                  : s,
                              ),
                            )
                          }
                        />
                        Active
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setHeroSlides((prev) =>
                            prev.filter((s) => s.id !== slide.id),
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    <div className="md:col-span-4 space-y-2">
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-black/[0.08] bg-[#F4F5F7]">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <label className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-black/[0.1] bg-[#F4F5F7] px-3 py-2 text-xs font-semibold text-[#111317] hover:bg-[#E7EAF0] cursor-pointer">
                        {heroUploadingId === slide.id
                          ? "Uploading..."
                          : "Upload Slide Image"}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleHeroImageUpload(slide.id, e)}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="md:col-span-8 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="admin-label">Headline</label>
                          <input
                            required
                            value={slide.title}
                            onChange={(e) =>
                              setHeroSlides((prev) =>
                                prev.map((s) =>
                                  s.id === slide.id
                                    ? { ...s, title: e.target.value }
                                    : s,
                                ),
                              )
                            }
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label className="admin-label">Highlight Word</label>
                          <input
                            value={slide.highlight}
                            onChange={(e) =>
                              setHeroSlides((prev) =>
                                prev.map((s) =>
                                  s.id === slide.id
                                    ? { ...s, highlight: e.target.value }
                                    : s,
                                ),
                              )
                            }
                            className="admin-input"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="admin-label">Subtitle</label>
                        <textarea
                          rows={2}
                          value={slide.subtitle}
                          onChange={(e) =>
                            setHeroSlides((prev) =>
                              prev.map((s) =>
                                s.id === slide.id
                                  ? { ...s, subtitle: e.target.value }
                                  : s,
                              ),
                            )
                          }
                          className="admin-input"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="admin-label">Button Text</label>
                          <input
                            value={slide.ctaText}
                            onChange={(e) =>
                              setHeroSlides((prev) =>
                                prev.map((s) =>
                                  s.id === slide.id
                                    ? { ...s, ctaText: e.target.value }
                                    : s,
                                ),
                              )
                            }
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label className="admin-label">Button Link</label>
                          <input
                            value={slide.ctaLink}
                            onChange={(e) =>
                              setHeroSlides((prev) =>
                                prev.map((s) =>
                                  s.id === slide.id
                                    ? { ...s, ctaLink: e.target.value }
                                    : s,
                                ),
                              )
                            }
                            className="admin-input"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button type="submit" className="admin-btn-primary">
                Save Hero Slides
              </button>
              {heroSavedNotice ? (
                <span className="text-sm font-medium text-[#15803D]">
                  {heroSavedNotice}
                </span>
              ) : null}
            </div>
          </form>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <PageHeader title="Home" />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {[
                {
                  label: "Products",
                  value: activeProducts,
                  tab: "products" as AdminTab,
                },
                {
                  label: "Featured",
                  value: featuredProducts,
                  tab: "products" as AdminTab,
                },
                {
                  label: "New enquiries",
                  value: newEnquiries,
                  tab: "enquiries" as AdminTab,
                  highlight: true,
                },
                {
                  label: "Categories",
                  value: categories.length,
                  tab: "categories" as AdminTab,
                },
              ].map((kpi) => (
                <button
                  key={kpi.label}
                  type="button"
                  onClick={() => goToTab(kpi.tab)}
                  className="rounded-2xl border border-black/[0.07] bg-white p-4 sm:p-5 text-left hover:border-[#EA580C]/40 transition-colors"
                >
                  <p className="text-xs font-medium text-[#7C828E]">{kpi.label}</p>
                  <p
                    className={`mt-1 text-2xl font-semibold ${
                      kpi.highlight ? "text-[#EA580C]" : "text-[#111317]"
                    }`}
                  >
                    {kpi.value}
                  </p>
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-black/[0.07] bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-black/[0.06] px-5 py-4">
                <h2 className="text-base font-semibold text-[#111317]">
                  Latest enquiries
                </h2>
                <button
                  type="button"
                  onClick={() => goToTab("enquiries")}
                  className="text-sm font-semibold text-[#EA580C] hover:underline"
                >
                  View all
                </button>
              </div>
              {enquiries.length === 0 ? (
                <div className="px-5 py-8">
                  <p className="text-sm text-[#7C828E]">No enquiries yet.</p>
                </div>
              ) : (
                <div className="divide-y divide-[#E2E5EC]">
                  {enquiries.slice(0, 5).map((enq) => (
                    <button
                      key={enq.id}
                      type="button"
                      onClick={() => goToTab("enquiries")}
                      className="w-full px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left hover:bg-[#F4F5F7]/80"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#111317]">
                          {enq.name}
                          {enq.company ? (
                            <span className="font-normal text-[#7C828E]">
                              {" "}
                              · {enq.company}
                            </span>
                          ) : null}
                        </p>
                        <p className="text-xs text-[#4E535E]">
                          {enq.productName || "General"} · {enq.createdAt}
                        </p>
                      </div>
                      <StatusBadge status={enq.status} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="space-y-6">
            <PageHeader
              title="Products"
              action={
                <button
                  type="button"
                  onClick={openNewProduct}
                  className="admin-btn-primary !px-4 !py-2.5 text-sm"
                >
                  <Plus className="h-4 w-4" />
                  Add product
                </button>
              }
            />

            {showProductForm && (
              <form
                onSubmit={handleSaveProduct}
                noValidate
                className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-5"
              >
                <h2 className="text-lg font-semibold text-[#111317]">
                  {editingProduct ? "Edit product" : "Add product"}
                </h2>
                {productFormError ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600">
                    {productFormError}
                  </div>
                ) : null}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="admin-label">SKU *</label>
                    <input
                      value={pSku}
                      onChange={(e) => setPSku(e.target.value)}
                      placeholder="NX-ENG-780T"
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Name *</label>
                    <input
                      value={pName}
                      onChange={(e) => setPName(e.target.value)}
                      placeholder="Product name"
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Brand</label>
                    <select
                      value={pBrand}
                      onChange={(e) => setPBrand(e.target.value)}
                      className="admin-input"
                    >
                      {brands.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="admin-label">Category</label>
                    <select
                      value={pCategory}
                      onChange={(e) => setPCategory(e.target.value)}
                      className="admin-input"
                    >
                      {pCategory &&
                      !categories.some(
                        (c) =>
                          c.name.trim().toLowerCase() ===
                          pCategory.trim().toLowerCase(),
                      ) ? (
                        <option value={pCategory}>{pCategory} (Current)</option>
                      ) : null}
                      {categories.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="admin-label">Aircraft type</label>
                    <select
                      value={pIndustry}
                      onChange={(e) =>
                        setPIndustry(e.target.value as ProductIndustry)
                      }
                      className="admin-input"
                    >
                      <option value="Commercial">Commercial</option>
                      <option value="Regional & Business">
                        Regional & Business
                      </option>
                      <option value="All Aircraft">All Aircraft</option>
                    </select>
                  </div>
                  <div>
                    <label className="admin-label">Price (₹) *</label>
                    <input
                      value={pPrice}
                      onChange={(e) => setPPrice(e.target.value)}
                      placeholder="₹1,00,000 – ₹1,50,000 / unit"
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">MOQ *</label>
                    <input
                      value={pMoq}
                      onChange={(e) => setPMoq(e.target.value)}
                      placeholder="1 unit"
                      className="admin-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="admin-label">Lead time *</label>
                  <input
                    value={pLeadTime}
                    onChange={(e) => setPLeadTime(e.target.value)}
                    placeholder="2–4 business days"
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">Short description *</label>
                  <input
                    value={pShortDesc}
                    onChange={(e) => setPShortDesc(e.target.value)}
                    placeholder="Short description"
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">Description</label>
                  <textarea
                    rows={3}
                    value={pDesc}
                    onChange={(e) => setPDesc(e.target.value)}
                    placeholder="Description"
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">Specs (Label: Value)</label>
                  <textarea
                    rows={3}
                    value={pSpecsText}
                    onChange={(e) => setPSpecsText(e.target.value)}
                    placeholder="Certification: FAA 8130-3"
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">Applications (one per line)</label>
                  <textarea
                    rows={3}
                    value={pApplicationsText}
                    onChange={(e) => setPApplicationsText(e.target.value)}
                    placeholder="Commercial Narrow-Body Turbofans"
                    className="admin-input"
                  />
                </div>

                <div className="space-y-3">
                  <label className="admin-label">
                    Technical documents ({pTechnicalDocuments.length})
                  </label>
                  {pTechnicalDocuments.length > 0 ? (
                    <div className="space-y-2">
                      {pTechnicalDocuments.map((document, idx) => (
                        <div
                          key={`${document.url}-${idx}`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.08] bg-[#F4F5F7] px-3 py-2"
                        >
                          <a
                            href={resolveDocumentUrl(document.url, document.name)}
                            target="_blank"
                            rel="noreferrer"
                            className="truncate text-xs font-medium text-[#111317] hover:text-[#EA580C]"
                          >
                            {document.name}
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              setPTechnicalDocuments((prev) =>
                                prev.filter((_, i) => i !== idx),
                              )
                            }
                            className="shrink-0 text-xs font-semibold text-[#C2410C] hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-dashed border-black/[0.15] px-4 py-2 text-xs font-medium text-[#4E535E] hover:border-[#EA580C] hover:text-[#EA580C]">
                    <Plus className="h-4 w-4" />
                    {pDocumentUploading ? "Uploading..." : "Upload document"}
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,application/pdf"
                      onChange={handleTechnicalDocumentUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="space-y-3">
                  <label className="admin-label">Images ({pImages.length})</label>
                  <div className="flex flex-wrap gap-3">
                    {pImages.map((imgSrc, idx) => (
                      <div
                        key={idx}
                        className="relative h-20 w-24 rounded-xl border border-black/[0.08] overflow-hidden bg-[#F4F5F7]"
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
                              prev.filter((_, i) => i !== idx),
                            )
                          }
                          className="absolute top-1 right-1 h-5 w-5 rounded-full bg-[#111317]/80 text-white text-xs flex items-center justify-center hover:bg-[#EA580C]"
                          title="Remove image"
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                    <label className="h-20 w-28 rounded-xl border-2 border-dashed border-black/[0.1] hover:border-[#EA580C] bg-[#F4F5F7] flex flex-col items-center justify-center cursor-pointer text-xs font-medium text-[#4E535E] hover:text-[#EA580C] transition-colors">
                      <Plus className="h-4 w-4 mb-1" />
                      {pUploading ? "Uploading..." : "Upload"}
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

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="admin-label">Stock *</label>
                    <select
                      value={pInStock ? "in" : "out"}
                      onChange={(e) => setPInStock(e.target.value === "in")}
                      className="admin-input"
                    >
                      <option value="in">In Stock</option>
                      <option value="out">Out of Stock</option>
                    </select>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-sm text-[#4E535E]">
                      <input
                        type="checkbox"
                        checked={pPublished}
                        onChange={(e) => setPPublished(e.target.checked)}
                        className="accent-[#EA580C]"
                      />
                      Published
                    </label>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-sm text-[#4E535E]">
                      <input
                        type="checkbox"
                        checked={pFeatured}
                        onChange={(e) => setPFeatured(e.target.checked)}
                        className="accent-[#EA580C]"
                      />
                      Featured
                    </label>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button type="submit" className="admin-btn-primary">
                    Save product
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowProductForm(false)}
                    className="rounded-xl border border-black/[0.1] px-5 py-3 text-sm font-semibold text-[#111317] hover:bg-[#F4F5F7] transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="rounded-2xl border border-[#E2E5EC] bg-white overflow-hidden">
              <div className="border-b border-[#E2E5EC] px-4 py-3 flex flex-col sm:flex-row gap-3">
                <input
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search SKU, name, or category..."
                  className="admin-input flex-1"
                />
                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="admin-input sm:w-60"
                  aria-label="Filter products by category"
                >
                  <option value="All">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              {filteredProducts.length === 0 ? (
                <div className="p-4">
                  <EmptyState
                    title={products.length === 0 ? "No products" : "No matches"}
                  />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F4F5F7] border-b border-[#E2E5EC] text-xs font-semibold text-[#7C828E]">
                      <tr>
                        <th className="px-4 py-3">SKU</th>
                        <th className="px-4 py-3">Product</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Technical Documents</th>
                        <th className="px-4 py-3">Stock</th>
                        <th className="px-4 py-3">Website</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E5EC]">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-[#F4F5F7]/70">
                          <td className="px-4 py-3.5 text-xs text-[#7C828E]">
                            {p.sku}
                          </td>
                          <td className="px-4 py-3.5 font-medium text-[#111317]">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.images?.[0] || p.image}
                                alt={p.name}
                                className="h-10 w-10 rounded-lg object-cover border border-black/[0.08] bg-[#F4F5F7] shrink-0"
                              />
                              <span>{p.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-[#4E535E]">
                            {p.category}
                          </td>
                          <td className="px-4 py-3.5 text-xs text-[#4E535E]">
                            {p.technicalDocuments?.length ? (
                              <span className="inline-flex rounded-lg bg-[#FFF6EC] px-2.5 py-1 font-semibold text-[#C2410C]">
                                {p.technicalDocuments.length}{" "}
                                {p.technicalDocuments.length === 1
                                  ? "document"
                                  : "documents"}
                              </span>
                            ) : (
                              <span className="text-[#9CA3AF]">None</span>
                            )}
                          </td>
                          <td className="px-4 py-3.5">
                            <button
                              type="button"
                              onClick={() => handleToggleStock(p)}
                              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                                p.inStock
                                  ? "bg-[#ECFDF3] text-[#15803D]"
                                  : "bg-[#FEF2F2] text-[#B91C1C]"
                              }`}
                            >
                              {p.inStock ? "In Stock" : "Out of Stock"}
                            </button>
                          </td>
                          <td className="px-4 py-3.5">
                            <button
                              type="button"
                              onClick={() => handleTogglePublish(p)}
                              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                                p.published
                                  ? "bg-[#ECFDF3] text-[#15803D]"
                                  : "bg-[#F4F5F7] text-[#7C828E] border border-[#E2E5EC]"
                              }`}
                            >
                              {p.published ? "Live" : "Hidden"}
                            </button>
                          </td>
                          <td className="px-4 py-3.5 text-right whitespace-nowrap space-x-3">
                            <button
                              type="button"
                              onClick={() => openEditProduct(p)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#111317] hover:underline"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(p.id)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#C2410C] hover:underline"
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
              )}
            </div>
          </div>
        )}

        {activeTab === "categories" && (
          <div className="space-y-6 max-w-4xl">
            <PageHeader
              title="Categories & Our Products Cards"
              description="Manage the category cards displayed in the Homepage 'Our Products' grid and catalog filters."
            />
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setCategoryFormError("");
                const name = newCatName.trim();
                if (!name || name.length < 2) {
                  setCategoryFormError("Category name is required.");
                  return;
                }
                if (
                  !editingCategory &&
                  categories.some(
                    (c) => c.name.toLowerCase() === name.toLowerCase(),
                  )
                ) {
                  setCategoryFormError("This category already exists.");
                  return;
                }
                try {
                  if (editingCategory) {
                    await apiFetch(
                      `/api/admin/categories/${editingCategory.id}`,
                      {
                        method: "PUT",
                        body: JSON.stringify({
                          name,
                          description: newCatDesc.trim(),
                          image: newCatImage,
                        }),
                      },
                    );
                  } else {
                    await apiFetch("/api/admin/categories", {
                      method: "POST",
                      body: JSON.stringify({
                        name,
                        description: newCatDesc.trim(),
                        image: newCatImage,
                      }),
                    });
                  }
                  setEditingCategory(null);
                  setNewCatName("");
                  setNewCatDesc("");
                  setNewCatImage("/images/prod-cat-adhesives.jpg");
                  await loadAll();
                } catch (err) {
                  setCategoryFormError(
                    err instanceof Error
                      ? err.message
                      : "Could not save category.",
                  );
                }
              }}
              noValidate
              className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[#111317]">
                {editingCategory
                  ? `Edit "${editingCategory.name}"`
                  : "Add new category"}
              </h2>
              {categoryFormError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600">
                  {categoryFormError}
                </div>
              ) : null}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="admin-label">Name *</label>
                  <input
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="e.g. Adhesives"
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Description</label>
                  <input
                    value={newCatDesc}
                    onChange={(e) => setNewCatDesc(e.target.value)}
                    placeholder="Short description"
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-4">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-black/[0.08] bg-[#8E95A4]">
                    <img
                      src={newCatImage}
                      alt="Category preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="sm:col-span-8 space-y-2">
                  <label className="admin-label">Card Image</label>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-2 rounded-lg border border-black/[0.1] bg-[#F4F5F7] px-3.5 py-2 text-xs font-semibold text-[#111317] hover:bg-[#E7EAF0] cursor-pointer">
                      {catUploading ? "Uploading..." : "Upload Image"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCategoryImageUpload}
                        className="hidden"
                      />
                    </label>
                    <input
                      value={newCatImage}
                      onChange={(e) => setNewCatImage(e.target.value)}
                      placeholder="/images/prod-cat-adhesives.jpg"
                      className="admin-input flex-1"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button type="submit" className="admin-btn-primary">
                  {editingCategory ? "Update category" : "Add category"}
                </button>
                {editingCategory ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCategory(null);
                      setNewCatName("");
                      setNewCatDesc("");
                      setNewCatImage("/images/prod-cat-adhesives.jpg");
                    }}
                    className="rounded-xl border border-black/[0.1] px-4 py-2 text-xs font-semibold text-[#111317]"
                  >
                    Cancel
                  </button>
                ) : null}
              </div>
            </form>

            {categories.length === 0 ? (
              <EmptyState title="No categories" />
            ) : (
              <div className="rounded-2xl border border-[#E2E5EC] bg-white divide-y divide-[#E2E5EC]">
                {categories.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={c.image || "/images/prod-cat-adhesives.jpg"}
                        alt={c.name}
                        className="h-12 w-18 rounded-lg object-cover border border-black/[0.08] bg-[#8E95A4] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#111317] truncate">
                          {c.name}
                        </p>
                        <p className="text-xs text-[#7C828E] truncate">
                          {c.description || "No description"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCategory(c);
                          setNewCatName(c.name);
                          setNewCatDesc(c.description || "");
                          setNewCatImage(
                            c.image || "/images/prod-cat-adhesives.jpg",
                          );
                          setCategoryFormError("");
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#111317] hover:underline"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (
                            !window.confirm(
                              `Delete category "${c.name}"?`,
                            )
                          ) {
                            return;
                          }
                          await apiFetch(`/api/admin/categories/${c.id}`, {
                            method: "DELETE",
                          });
                          await loadAll();
                        }}
                        className="text-xs font-medium text-[#C2410C] hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "blogs" && (
          <div className="space-y-6">
            <PageHeader
              title="Blogs"
              description="Publish aviation technical guides, traceability updates, and company news."
              action={
                <button
                  type="button"
                  onClick={openNewBlog}
                  className="admin-btn-primary inline-flex items-center gap-1.5"
                >
                  <Plus className="h-4 w-4" />
                  Add blog post
                </button>
              }
            />

            {showBlogForm && (
              <form
                onSubmit={handleSaveBlog}
                className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4 max-w-4xl"
              >
                <h2 className="text-lg font-semibold text-[#111317]">
                  {editingBlog ? "Edit blog post" : "Create blog post"}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="admin-label">Title *</label>
                    <input
                      required
                      value={bTitle}
                      onChange={(e) => setBTitle(e.target.value)}
                      placeholder="Article headline"
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Category</label>
                    <input
                      value={bCategory}
                      onChange={(e) => setBCategory(e.target.value)}
                      placeholder="e.g. Compliance & Quality"
                      className="admin-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="admin-label">Author</label>
                    <input
                      value={bAuthor}
                      onChange={(e) => setBAuthor(e.target.value)}
                      placeholder="NEXOLITE Editorial Team"
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Read time</label>
                    <input
                      value={bReadTime}
                      onChange={(e) => setBReadTime(e.target.value)}
                      placeholder="4 min read"
                      className="admin-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="admin-label">Short Excerpt</label>
                  <input
                    value={bExcerpt}
                    onChange={(e) => setBExcerpt(e.target.value)}
                    placeholder="Brief summary shown on blog cards..."
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">Full Content *</label>
                  <textarea
                    required
                    rows={6}
                    value={bContent}
                    onChange={(e) => setBContent(e.target.value)}
                    placeholder="Write the full article content..."
                    className="admin-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-4">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-black/[0.08] bg-[#F4F5F7]">
                      <img
                        src={bImage}
                        alt="Blog cover"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-8 space-y-3">
                    <label className="inline-flex items-center gap-2 rounded-lg border border-black/[0.1] bg-[#F4F5F7] px-3.5 py-2 text-xs font-semibold text-[#111317] hover:bg-[#E7EAF0] cursor-pointer">
                      {bUploading ? "Uploading..." : "Upload Cover Image"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleBlogImageUpload}
                        className="hidden"
                      />
                    </label>
                    <div>
                      <label className="inline-flex items-center gap-2 text-sm font-medium text-[#111317]">
                        <input
                          type="checkbox"
                          checked={bPublished}
                          onChange={(e) => setBPublished(e.target.checked)}
                        />
                        Published on website
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="submit" className="admin-btn-primary">
                    {editingBlog ? "Update post" : "Publish post"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBlogForm(false)}
                    className="rounded-xl border border-black/[0.1] px-4 py-2 text-xs font-semibold text-[#111317]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {blogs.length === 0 ? (
              <EmptyState
                title="No blog posts yet"
                description="Click Add blog post to publish your first article."
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {blogs.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-2xl border border-black/[0.08] bg-white overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F5F7] border-b border-black/[0.06]">
                        <img
                          src={b.image}
                          alt={b.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#EA580C]">
                            {b.category}
                          </span>
                          <span className="text-[#7C828E]">{b.createdAt}</span>
                        </div>
                        <h3 className="text-sm font-semibold text-[#111317] line-clamp-2">
                          {b.title}
                        </h3>
                        <p className="text-xs text-[#4E535E] line-clamp-2">
                          {b.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleBlogPublish(b)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                          b.published
                            ? "bg-[#111317] text-white"
                            : "bg-[#F4F5F7] text-[#7C828E]"
                        }`}
                      >
                        {b.published ? "Published" : "Draft"}
                      </button>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openEditBlog(b)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#111317] hover:underline"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBlog(b.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "careers" && (
          <div className="space-y-8">
            <PageHeader
              title="Careers"
              description="Manage the Careers page header banner and add, edit, publish, or delete open job postings."
              action={
                <button
                  type="button"
                  onClick={openNewCareer}
                  className="admin-btn-primary inline-flex items-center gap-1.5"
                >
                  <Plus className="h-4 w-4" />
                  Add job posting
                </button>
              }
            />

            {showCareerForm && (
              <form
                onSubmit={handleSaveCareer}
                className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4 max-w-4xl"
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-[#111317]">
                    {editingCareer ? "Edit job posting" : "Create job posting"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowCareerForm(false)}
                    className="rounded-lg p-1.5 text-[#7C828E] hover:bg-[#F4F5F7] hover:text-[#111317]"
                    aria-label="Close job form"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {careerFormError ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                    {careerFormError}
                  </div>
                ) : null}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="admin-label">Role Title *</label>
                    <input
                      required
                      value={cTitle}
                      onChange={(e) => setCTitle(e.target.value)}
                      placeholder="e.g. Aviation Procurement & RFQ Executive"
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Department *</label>
                    <input
                      required
                      list="career-departments"
                      value={cDepartment}
                      onChange={(e) => setCDepartment(e.target.value)}
                      placeholder="e.g. Sales & Procurement"
                      className="admin-input"
                    />
                    <datalist id="career-departments">
                      <option value="Sales & Procurement" />
                      <option value="Operations & Logistics" />
                      <option value="Quality & Compliance" />
                      <option value="Engineering & MRO" />
                      <option value="Finance & Administration" />
                    </datalist>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="admin-label">Location *</label>
                    <input
                      required
                      value={cLocation}
                      onChange={(e) => setCLocation(e.target.value)}
                      placeholder="New Delhi / Sonipat"
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Employment Type</label>
                    <select
                      value={cType}
                      onChange={(e) => setCType(e.target.value)}
                      className="admin-input"
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                  <div>
                    <label className="admin-label">Experience</label>
                    <input
                      value={cExperience}
                      onChange={(e) => setCExperience(e.target.value)}
                      placeholder="2–5 Years"
                      className="admin-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="admin-label">Role Summary *</label>
                  <textarea
                    required
                    rows={3}
                    value={cSummary}
                    onChange={(e) => setCSummary(e.target.value)}
                    placeholder="Brief description of responsibilities and scope..."
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">
                    Key Requirements (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={cRequirementsText}
                    onChange={(e) => setCRequirementsText(e.target.value)}
                    placeholder={
                      "Experience in aviation spares or industrial B2B procurement\nStrong familiarity with P/N cross-referencing\nClear written & verbal communication"
                    }
                    className="admin-input"
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-sm font-medium text-[#111317]">
                  <input
                    type="checkbox"
                    checked={cPublished}
                    onChange={(e) => setCPublished(e.target.checked)}
                  />
                  Published on Careers page
                </label>

                <div className="flex gap-3 pt-2">
                  <button type="submit" className="admin-btn-primary">
                    {editingCareer ? "Update job posting" : "Publish job posting"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCareerForm(false)}
                    className="rounded-xl border border-black/[0.1] px-4 py-2 text-xs font-semibold text-[#111317]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              <h2 className="text-base font-semibold text-[#111317]">
                Job Postings ({careers.length})
              </h2>
              {careers.length === 0 ? (
                <EmptyState
                  title="No job postings yet"
                  description="Click Add job posting to publish your first open role."
                />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {careers.map((job) => (
                    <div
                      key={job.id}
                      className="rounded-2xl border border-black/[0.08] bg-white p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-[#FFF6EC] px-3 py-1 text-xs font-semibold text-[#EA580C]">
                            {job.department}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#7C828E]">
                            <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                            {job.location} &bull; {job.type} ({job.experience})
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-[#111317]">
                          {job.title}
                        </h3>
                        <p className="text-xs text-[#4E535E] line-clamp-2 leading-relaxed">
                          {job.summary}
                        </p>
                        {job.requirements?.length ? (
                          <p className="text-[11px] text-[#7C828E]">
                            {job.requirements.length} requirement
                            {job.requirements.length === 1 ? "" : "s"} listed
                          </p>
                        ) : null}
                      </div>

                      <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleCareerPublish(job)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                            job.published
                              ? "bg-[#111317] text-white"
                              : "bg-[#F4F5F7] text-[#7C828E]"
                          }`}
                        >
                          {job.published ? "Published" : "Draft"}
                        </button>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => openEditCareer(job)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#111317] hover:underline"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCareer(job.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {careerPage && (
              <form
                onSubmit={handleSaveCareerPage}
                className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4 max-w-4xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-semibold text-[#111317]">
                      Careers Page Header Content
                    </h2>
                    <p className="text-xs text-[#7C828E]">
                      Customize the top hero banner copy and image shown on /careers.
                    </p>
                  </div>
                  {careerPageSavedNotice ? (
                    <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {careerPageSavedNotice}
                    </span>
                  ) : null}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="admin-label">Badge Label</label>
                    <input
                      value={careerPage.badge}
                      onChange={(e) =>
                        setCareerPage({ ...careerPage, badge: e.target.value })
                      }
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Headline Prefix</label>
                    <input
                      value={careerPage.title}
                      onChange={(e) =>
                        setCareerPage({ ...careerPage, title: e.target.value })
                      }
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Orange Highlight Phrase</label>
                    <input
                      value={careerPage.highlight}
                      onChange={(e) =>
                        setCareerPage({
                          ...careerPage,
                          highlight: e.target.value,
                        })
                      }
                      className="admin-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="admin-label">Hero Subtitle</label>
                  <textarea
                    rows={3}
                    value={careerPage.subtitle}
                    onChange={(e) =>
                      setCareerPage({ ...careerPage, subtitle: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-4">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-black/[0.08] bg-[#F4F5F7]">
                      <img
                        src={careerPage.heroImage}
                        alt="Careers hero preview"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-8 space-y-2">
                    <label className="inline-flex items-center gap-2 rounded-lg border border-black/[0.1] bg-[#F4F5F7] px-3.5 py-2 text-xs font-semibold text-[#111317] hover:bg-[#E7EAF0] cursor-pointer">
                      {careerPageUploading
                        ? "Uploading..."
                        : "Upload Careers Hero Image"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCareerPageImageUpload}
                        className="hidden"
                      />
                    </label>
                    <p className="text-xs text-[#7C828E]">
                      Shown alongside the Careers hero introduction on the public page.
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <button type="submit" className="admin-btn-primary">
                    Save page header
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {activeTab === "enquiries" && (
          <div className="space-y-5">
            <PageHeader
              title="Enquiries"
              action={
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] px-4 py-2.5 text-sm font-semibold text-white hover:bg-black"
                >
                  <Download className="h-4 w-4" />
                  Export CSV
                </button>
              }
            />

            {(() => {
              const source = enquiries;
              const statusTabs: Array<"All" | Enquiry["status"]> = [
                "All",
                "New",
                "In Review",
                "Quoted",
                "Closed",
              ];
              const list = source.filter((enq) => {
                if (
                  enquiryStatusFilter !== "All" &&
                  enq.status !== enquiryStatusFilter
                ) {
                  return false;
                }
                const q = enquirySearch.trim().toLowerCase();
                if (!q) return true;
                return (
                  enq.name.toLowerCase().includes(q) ||
                  enq.email.toLowerCase().includes(q) ||
                  enq.company.toLowerCase().includes(q) ||
                  (enq.productName || "").toLowerCase().includes(q) ||
                  enq.id.toLowerCase().includes(q)
                );
              });

              return (
                <>
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {statusTabs.map((status) => {
                        const count =
                          status === "All"
                            ? source.length
                            : source.filter((e) => e.status === status).length;
                        const active = enquiryStatusFilter === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setEnquiryStatusFilter(status)}
                            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? "bg-[#111317] text-white"
                                : "bg-white border border-[#E2E5EC] text-[#4E535E] hover:border-[#111317]/30"
                            }`}
                          >
                            {status}
                            <span className="ml-1.5 opacity-70">{count}</span>
                          </button>
                        );
                      })}
                    </div>
                    <input
                      value={enquirySearch}
                      onChange={(e) => setEnquirySearch(e.target.value)}
                      placeholder="Search name, email, product..."
                      className="admin-input lg:max-w-xs"
                    />
                  </div>

                  {source.length === 0 ? (
                    <EmptyState title="No enquiries" />
                  ) : list.length === 0 ? (
                    <EmptyState title="No matches" />
                  ) : (
                    <div className="space-y-3">
                      {list.map((enq) => {
                        const whatsapp = enq.phone?.replace(/[^0-9]/g, "");
                        return (
                          <div
                            key={enq.id}
                            className={`rounded-2xl border bg-white overflow-hidden ${
                              enq.status === "New"
                                ? "border-[#EA580C]/35"
                                : "border-[#E2E5EC]"
                            }`}
                          >
                            <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-start lg:justify-between">
                              <div className="min-w-0 flex-1 space-y-3">
                                <div className="flex flex-wrap items-center gap-2">
                                  <StatusBadge status={enq.status} />
                                  <span className="text-xs text-[#7C828E]">
                                    {enq.id}
                                  </span>
                                  <span className="text-xs text-[#7C828E]">
                                    {enq.createdAt}
                                  </span>
                                </div>

                                <div>
                                  <h3 className="text-base font-semibold text-[#111317]">
                                    {enq.name}
                                  </h3>
                                  {enq.company ? (
                                    <p className="text-sm text-[#7C828E]">
                                      {enq.company}
                                    </p>
                                  ) : null}
                                </div>

                                <div className="grid gap-2 sm:grid-cols-2">
                                  <a
                                    href={`mailto:${enq.email}`}
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#F4F5F7] px-3 py-2 text-sm text-[#111317] hover:bg-[#EAECEF]"
                                  >
                                    <Mail className="h-3.5 w-3.5 text-[#7C828E] shrink-0" />
                                    <span className="truncate">{enq.email}</span>
                                  </a>
                                  {enq.phone ? (
                                    <a
                                      href={`tel:${enq.phone}`}
                                      className="inline-flex items-center gap-2 rounded-xl bg-[#F4F5F7] px-3 py-2 text-sm text-[#111317] hover:bg-[#EAECEF]"
                                    >
                                      <Phone className="h-3.5 w-3.5 text-[#7C828E] shrink-0" />
                                      <span>{enq.phone}</span>
                                    </a>
                                  ) : (
                                    <div className="inline-flex items-center gap-2 rounded-xl bg-[#F4F5F7] px-3 py-2 text-sm text-[#7C828E]">
                                      <Phone className="h-3.5 w-3.5 shrink-0" />
                                      No phone
                                    </div>
                                  )}
                                </div>

                                <div className="rounded-xl border border-[#E2E5EC] px-3 py-2.5">
                                  <p className="text-sm font-medium text-[#111317]">
                                    {enq.productName || "General enquiry"}
                                  </p>
                                  <p className="mt-0.5 text-xs text-[#7C828E]">
                                    Qty: {enq.quantity || "-"}
                                  </p>
                                </div>

                                {enq.message ? (
                                  <p className="text-sm leading-relaxed text-[#4E535E]">
                                    {enq.message}
                                  </p>
                                ) : null}
                              </div>

                              <div className="flex w-full flex-col gap-2 lg:w-44 shrink-0">
                                <label className="admin-label mb-0">Status</label>
                                <select
                                  value={enq.status}
                                  onChange={(e) =>
                                    handleUpdateEnquiry(enq.id, {
                                      status: e.target
                                        .value as Enquiry["status"],
                                    })
                                  }
                                  className="admin-input"
                                >
                                  <option value="New">New</option>
                                  <option value="In Review">In Review</option>
                                  <option value="Quoted">Quoted</option>
                                  <option value="Closed">Closed</option>
                                </select>

                                <div className="grid grid-cols-2 gap-2">
                                  <a
                                    href={`mailto:${enq.email}`}
                                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E5EC] px-3 py-2 text-xs font-semibold text-[#111317] hover:bg-[#F4F5F7]"
                                  >
                                    <Mail className="h-3.5 w-3.5" />
                                    Email
                                  </a>
                                  {enq.phone ? (
                                    <a
                                      href={`tel:${enq.phone}`}
                                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E5EC] px-3 py-2 text-xs font-semibold text-[#111317] hover:bg-[#F4F5F7]"
                                    >
                                      <Phone className="h-3.5 w-3.5" />
                                      Call
                                    </a>
                                  ) : (
                                    <span className="inline-flex items-center justify-center rounded-xl border border-dashed border-[#E2E5EC] px-3 py-2 text-xs text-[#7C828E]">
                                      No call
                                    </span>
                                  )}
                                </div>

                                {whatsapp ? (
                                  <a
                                    href={`https://wa.me/${whatsapp}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#111317] px-3 py-2 text-xs font-semibold text-white hover:bg-black"
                                  >
                                    <MessageCircle className="h-3.5 w-3.5" />
                                    WhatsApp
                                  </a>
                                ) : null}
                              </div>
                            </div>

                            <div className="border-t border-[#E2E5EC] bg-[#F4F5F7]/70 px-4 py-3 sm:px-5">
                              <div className="flex items-center gap-2">
                                <FileText className="h-4 w-4 text-[#7C828E] shrink-0" />
                                <input
                                  type="text"
                                  defaultValue={enq.internalNotes}
                                  onBlur={(e) =>
                                    handleUpdateEnquiry(enq.id, {
                                      internalNotes: e.target.value,
                                    })
                                  }
                                  placeholder="Add note..."
                                  className="admin-input !bg-white"
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}

        {activeTab === "users" && (
          <div className="space-y-6">
            <PageHeader
              title="Registered Users"
              description="Inspect registered buyer accounts, organization details, and contact information."
              action={
                <button
                  type="button"
                  onClick={handleExportUsersCsv}
                  className="inline-flex items-center gap-2 rounded-xl border border-black/[0.1] bg-white px-4 py-2 text-xs font-semibold text-[#111317] hover:bg-[#F4F5F7]"
                >
                  <Download className="h-4 w-4 text-[#EA580C]" />
                  Export CSV
                </button>
              }
            />

            {(() => {
              const q = userSearch.trim().toLowerCase();
              const filteredUsers = users.filter((u) => {
                if (!q) return true;
                return (
                  u.name.toLowerCase().includes(q) ||
                  (u.company || "").toLowerCase().includes(q) ||
                  u.email.toLowerCase().includes(q) ||
                  (u.phone || "").toLowerCase().includes(q) ||
                  u.id.toLowerCase().includes(q)
                );
              });
              const withCompanyCount = users.filter(
                (u) => (u.company || "").trim().length > 0,
              ).length;
              const currentMonth = new Date().toISOString().slice(0, 7);
              const joinedThisMonth = users.filter((u) =>
                (u.createdAt || "").startsWith(currentMonth),
              ).length;

              return (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    <div className="rounded-2xl border border-black/[0.07] bg-white p-4">
                      <p className="text-xs font-medium text-[#7C828E]">
                        Total Registered Users
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-[#111317]">
                        {users.length}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-black/[0.07] bg-white p-4">
                      <p className="text-xs font-medium text-[#7C828E]">
                        With Organization
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-[#111317]">
                        {withCompanyCount}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-black/[0.07] bg-white p-4">
                      <p className="text-xs font-medium text-[#7C828E]">
                        Joined This Month
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-[#EA580C]">
                        {joinedThisMonth}
                      </p>
                    </div>
                  </div>

                  <div className="relative max-w-md">
                    <Search className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      placeholder="Search by name, company, email, phone, or ID..."
                      className="admin-input !pl-10 !bg-white"
                    />
                  </div>

                  {selectedUser && (
                    <div className="rounded-2xl border border-[#EA580C]/30 bg-white p-5 sm:p-6 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div className="h-12 w-12 rounded-2xl bg-[#FFF6EC] border border-[#FDBA74]/60 flex items-center justify-center text-lg font-bold text-[#EA580C] shrink-0">
                            {selectedUser.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-xs font-mono text-[#7C828E]">
                              {selectedUser.id}
                            </p>
                            <h3 className="text-lg font-semibold text-[#111317]">
                              {selectedUser.name}
                            </h3>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedUser(null)}
                          className="rounded-lg p-1.5 text-[#7C828E] hover:bg-[#F4F5F7] hover:text-[#111317]"
                          aria-label="Close user details"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                        <div className="rounded-xl bg-[#F4F5F7]/70 p-3">
                          <p className="text-xs text-[#7C828E]">Organization</p>
                          <p className="mt-0.5 font-medium text-[#111317]">
                            {selectedUser.company || "Not provided"}
                          </p>
                        </div>
                        <div className="rounded-xl bg-[#F4F5F7]/70 p-3">
                          <p className="text-xs text-[#7C828E]">Email</p>
                          <a
                            href={`mailto:${selectedUser.email}`}
                            className="mt-0.5 block font-medium text-[#EA580C] hover:underline break-all"
                          >
                            {selectedUser.email}
                          </a>
                        </div>
                        <div className="rounded-xl bg-[#F4F5F7]/70 p-3">
                          <p className="text-xs text-[#7C828E]">Phone</p>
                          {selectedUser.phone ? (
                            <a
                              href={`tel:${selectedUser.phone}`}
                              className="mt-0.5 block font-medium text-[#111317] hover:underline"
                            >
                              {selectedUser.phone}
                            </a>
                          ) : (
                            <p className="mt-0.5 font-medium text-[#7C828E]">
                              Not provided
                            </p>
                          )}
                        </div>
                        <div className="rounded-xl bg-[#F4F5F7]/70 p-3">
                          <p className="text-xs text-[#7C828E]">
                            Registered Date
                          </p>
                          <p className="mt-0.5 font-medium text-[#111317]">
                            {selectedUser.createdAt}
                          </p>
                        </div>
                      </div>

                      {(() => {
                        const relatedEnquiries = enquiries.filter(
                          (enq) =>
                            enq.email.toLowerCase() ===
                            selectedUser.email.toLowerCase(),
                        );
                        return (
                          <div className="pt-2 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 text-xs">
                            <span className="text-[#4E535E]">
                              Enquiries submitted with this email:{" "}
                              <strong className="text-[#111317]">
                                {relatedEnquiries.length}
                              </strong>
                            </span>
                            {relatedEnquiries.length > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveTab("enquiries");
                                  setEnquirySearch(selectedUser.email);
                                }}
                                className="font-semibold text-[#EA580C] hover:underline"
                              >
                                View matching enquiries →
                              </button>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {filteredUsers.length === 0 ? (
                    <EmptyState
                      title="No registered users found"
                      description={
                        users.length === 0
                          ? "Users who register via /register on the public website will appear here."
                          : "Try adjusting your search query."
                      }
                    />
                  ) : (
                    <div className="rounded-2xl border border-black/[0.08] bg-white overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-black/[0.06] bg-[#F4F5F7]/60 text-[11px] font-semibold uppercase tracking-wider text-[#7C828E]">
                              <th className="px-4 py-3">User</th>
                              <th className="px-4 py-3">Company</th>
                              <th className="px-4 py-3">Email</th>
                              <th className="px-4 py-3">Phone</th>
                              <th className="px-4 py-3">Joined</th>
                              <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/[0.06] text-sm">
                            {filteredUsers.map((u) => {
                              const enqCount = enquiries.filter(
                                (e) =>
                                  e.email.toLowerCase() ===
                                  u.email.toLowerCase(),
                              ).length;
                              return (
                                <tr
                                  key={u.id}
                                  className="hover:bg-[#F4F5F7]/40 transition-colors"
                                >
                                  <td className="px-4 py-3.5">
                                    <div className="flex items-center gap-3">
                                      <div className="h-9 w-9 rounded-xl bg-[#FFF6EC] text-[#EA580C] font-bold text-xs flex items-center justify-center shrink-0">
                                        {u.name.charAt(0).toUpperCase()}
                                      </div>
                                      <div className="min-w-0">
                                        <p className="font-semibold text-[#111317] truncate">
                                          {u.name}
                                        </p>
                                        <p className="text-[11px] font-mono text-[#7C828E]">
                                          {u.id}
                                          {enqCount > 0
                                            ? ` • ${enqCount} RFQ${enqCount === 1 ? "" : "s"}`
                                            : ""}
                                        </p>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-4 py-3.5 text-[#4E535E]">
                                    {u.company ? (
                                      <span className="inline-flex items-center gap-1.5">
                                        <Building2 className="h-3.5 w-3.5 text-[#7C828E] shrink-0" />
                                        {u.company}
                                      </span>
                                    ) : (
                                      <span className="text-[#9CA3AF]">—</span>
                                    )}
                                  </td>
                                  <td className="px-4 py-3.5">
                                    <a
                                      href={`mailto:${u.email}`}
                                      className="inline-flex items-center gap-1.5 text-[#111317] hover:text-[#EA580C]"
                                    >
                                      <Mail className="h-3.5 w-3.5 text-[#EA580C] shrink-0" />
                                      <span className="truncate max-w-[220px]">
                                        {u.email}
                                      </span>
                                    </a>
                                  </td>
                                  <td className="px-4 py-3.5 text-[#4E535E]">
                                    {u.phone ? (
                                      <a
                                        href={`tel:${u.phone}`}
                                        className="inline-flex items-center gap-1.5 hover:text-[#111317]"
                                      >
                                        <Phone className="h-3.5 w-3.5 text-[#7C828E] shrink-0" />
                                        <span>{u.phone}</span>
                                      </a>
                                    ) : (
                                      <span className="text-[#9CA3AF]">—</span>
                                    )}
                                  </td>
                                  <td className="px-4 py-3.5 text-xs text-[#7C828E] whitespace-nowrap">
                                    {u.createdAt}
                                  </td>
                                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                                    <div className="inline-flex items-center gap-3">
                                      <button
                                        type="button"
                                        onClick={() => setSelectedUser(u)}
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#111317] hover:underline"
                                      >
                                        <Eye className="h-3.5 w-3.5" />
                                        Details
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteUser(u.id)}
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                        Delete
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}

        {activeTab === "about" && aboutPage && (
          <AboutPageEditor
            value={aboutPage}
            onChange={setAboutPage}
            onSave={handleSaveAboutPage}
            saving={aboutSaving}
            savedNotice={aboutSavedNotice}
          />
        )}

        {activeTab === "contact" && contactPage && (
          <ContactPageEditor
            value={contactPage}
            onChange={setContactPage}
            onSave={handleSaveContactPage}
            saving={contactSaving}
            savedNotice={contactSavedNotice}
            onOpenWebsiteSettings={() => goToTab("website")}
          />
        )}

        {activeTab === "distributors" && distributors && (
          <DistributorsEditor
            value={distributors}
            onChange={setDistributors}
            onSave={handleSaveDistributors}
            saving={distSaving}
            savedNotice={distSavedNotice}
          />
        )}

        {activeTab === "homeSections" && homeSections && (
          <HomeSectionsEditor
            value={homeSections}
            onChange={setHomeSections}
            onSave={handleSaveHomeSections}
            saving={homeSaving}
            savedNotice={homeSavedNotice}
          />
        )}

        {activeTab === "partners" && (
          <PartnersManager
            registeredPartners={registeredPartners}
            onChangeRegistered={setRegisteredPartners}
            applications={partnerApplications}
            onChangeApplications={setPartnerApplications}
          />
        )}

        {activeTab === "website" && brandSettings && (
          <form
            onSubmit={handleSaveBrandSettings}
            noValidate
            className="max-w-3xl space-y-6"
          >
            <PageHeader title="Website" />

            <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-5">
              {websiteFormError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600">
                  {websiteFormError}
                </div>
              ) : null}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="admin-label">Company name *</label>
                  <input
                    value={brandSettings.companyName}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        companyName: e.target.value,
                      })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Contact person</label>
                  <input
                    value={brandSettings.contactPerson || ""}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        contactPerson: e.target.value,
                      })
                    }
                    placeholder="Rajeev Kumar"
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Tagline</label>
                  <input
                    value={brandSettings.tagline}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        tagline: e.target.value,
                      })
                    }
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="admin-label">Email *</label>
                  <input
                    type="email"
                    value={brandSettings.contactEmail}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        contactEmail: e.target.value,
                      })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Phone *</label>
                  <input
                    value={brandSettings.contactPhone}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        contactPhone: e.target.value,
                      })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">WhatsApp *</label>
                  <input
                    value={brandSettings.whatsapp}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        whatsapp: e.target.value,
                      })
                    }
                    className="admin-input"
                  />
                </div>
              </div>

              <div>
                <label className="admin-label">Business address *</label>
                <input
                  value={brandSettings.address}
                  onChange={(e) =>
                    setBrandSettings({
                      ...brandSettings,
                      address: e.target.value,
                    })
                  }
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">Registered address *</label>
                <input
                  value={brandSettings.registeredAddress}
                  onChange={(e) =>
                    setBrandSettings({
                      ...brandSettings,
                      registeredAddress: e.target.value,
                    })
                  }
                  className="admin-input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="admin-label">Light logo</label>
                  <input
                    value={brandSettings.lightLogoUrl}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        lightLogoUrl: e.target.value,
                      })
                    }
                    placeholder="/images/logo-light.png"
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Dark logo</label>
                  <input
                    value={brandSettings.darkLogoUrl}
                    onChange={(e) =>
                      setBrandSettings({
                        ...brandSettings,
                        darkLogoUrl: e.target.value,
                      })
                    }
                    placeholder="/images/logo-dark.png"
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="admin-btn-primary">
                  Save changes
                </button>
                {savedNotice ? (
                  <span className="text-sm font-medium text-[#15803D]">
                    {savedNotice}
                  </span>
                ) : null}
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
