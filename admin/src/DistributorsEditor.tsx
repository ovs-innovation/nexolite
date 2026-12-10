import React, { useState } from "react";
import { Check, Plus, Trash2, Upload } from "lucide-react";
import { apiFetch, DistributorItem, DistributorSettings } from "./api";

export function DistributorsEditor({
  value,
  onChange,
  onSave,
  saving,
  savedNotice,
}: {
  value: DistributorSettings;
  onChange: (next: DistributorSettings) => void;
  onSave: () => Promise<void>;
  saving: boolean;
  savedNotice: string;
}) {
  const [newName, setNewName] = useState("");
  const [newLogoUrl, setNewLogoUrl] = useState("");
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  const uploadLogo = (
    file: File | undefined,
    key: string,
    onDone: (url: string) => void,
  ) => {
    if (!file) return;
    setUploadingId(key);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        setUploadingId(null);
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
        onDone(res.url);
      } catch {
        onDone(dataUrl);
      } finally {
        setUploadingId(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddBrand = () => {
    const clean = newName.trim();
    if (!clean) return;
    const item: DistributorItem = {
      id: `dist-${Date.now().toString(36)}`,
      name: clean,
      logoUrl: newLogoUrl.trim(),
      active: true,
    };
    onChange({
      ...value,
      items: [...value.items, item],
    });
    setNewName("");
    setNewLogoUrl("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#111317]">
            Authorized Distributors &amp; Brands
          </h1>
          <p className="mt-1 text-sm text-[#4E535E]">
            Edit the section heading, add or remove brands, and upload custom
            brand logos shown in the homepage slider.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {savedNotice ? (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-700">
              <Check className="h-3.5 w-3.5" />
              {savedNotice}
            </span>
          ) : null}
          <button
            type="submit"
            disabled={saving}
            className="admin-btn-primary disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {/* Section Heading */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#111317]">
          Section Heading
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="admin-label">Heading Start</label>
            <input
              value={value.headingPrefix}
              onChange={(e) =>
                onChange({ ...value, headingPrefix: e.target.value })
              }
              placeholder="Authorized"
              className="admin-input"
            />
          </div>
          <div>
            <label className="admin-label">Highlighted Word (Orange)</label>
            <input
              value={value.headingHighlight}
              onChange={(e) =>
                onChange({ ...value, headingHighlight: e.target.value })
              }
              placeholder="Distributors"
              className="admin-input"
            />
          </div>
        </div>
      </div>

      {/* Add Brand */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#111317]">
            Add New Brand / Distributor
          </h2>
          <p className="text-xs text-[#7C828E]">
            Upload a logo image or enter a brand name (then click Save Changes
            to publish).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-5">
            <label className="admin-label">Brand Name *</label>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Honeywell Aerospace"
              className="admin-input"
            />
          </div>
          <div className="sm:col-span-5">
            <label className="admin-label">Logo Image (Optional)</label>
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F5F7] hover:bg-[#E7EAF0] border border-black/[0.08] px-3.5 py-2.5 text-xs font-semibold text-[#111317] cursor-pointer shrink-0">
                <Upload className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>
                  {uploadingId === "new" ? "Uploading..." : "Upload Logo"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    uploadLogo(e.target.files?.[0], "new", (url) =>
                      setNewLogoUrl(url),
                    )
                  }
                  className="hidden"
                />
              </label>
              <input
                value={newLogoUrl}
                onChange={(e) => setNewLogoUrl(e.target.value)}
                placeholder="Or paste image URL"
                className="admin-input !text-xs flex-1 min-w-0"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <button
              type="button"
              onClick={handleAddBrand}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <Plus className="h-4 w-4" />
              Add Brand
            </button>
          </div>
        </div>
      </div>

      {/* Brand Cards */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold text-[#111317]">
          Distributor Logos ({value.items.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {value.items.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-2xl border border-black/[0.08] bg-white p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#EA580C]">
                  Brand #{idx + 1}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...value.items];
                      next[idx] = { ...item, active: item.active === false };
                      onChange({ ...value, items: next });
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      item.active !== false
                        ? "bg-[#111317] text-white"
                        : "bg-[#F4F5F7] text-[#7C828E]"
                    }`}
                  >
                    {item.active !== false ? "Visible" : "Hidden"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...value,
                        items: value.items.filter((_, i) => i !== idx),
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>

              <div>
                <label className="admin-label">Brand Name</label>
                <input
                  value={item.name}
                  onChange={(e) => {
                    const next = [...value.items];
                    next[idx] = { ...item, name: e.target.value };
                    onChange({ ...value, items: next });
                  }}
                  className="admin-input"
                />
              </div>

              <div className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-3 flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="h-14 w-32 rounded-lg border border-black/[0.08] bg-white flex items-center justify-center p-2 shrink-0 overflow-hidden">
                  {item.logoUrl ? (
                    <img
                      src={item.logoUrl}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-[11px] font-semibold text-[#7C828E] text-center leading-tight">
                      {["airbus", "boeing", "ppg", "3m", "ge", "pw", "cfm", "rolls"].includes(
                        item.id,
                      )
                        ? "Built-in Logo"
                        : item.name}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#111317] hover:bg-[#EA580C] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      <span>
                        {uploadingId === item.id
                          ? "Uploading..."
                          : item.logoUrl
                            ? "Change Logo"
                            : "Upload Custom Logo"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          uploadLogo(e.target.files?.[0], item.id, (url) => {
                            const next = [...value.items];
                            next[idx] = { ...item, logoUrl: url };
                            onChange({ ...value, items: next });
                          })
                        }
                        className="hidden"
                      />
                    </label>
                    {item.logoUrl ? (
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...value.items];
                          next[idx] = { ...item, logoUrl: "" };
                          onChange({ ...value, items: next });
                        }}
                        className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                      >
                        Reset
                      </button>
                    ) : null}
                  </div>
                  <input
                    value={item.logoUrl || ""}
                    onChange={(e) => {
                      const next = [...value.items];
                      next[idx] = { ...item, logoUrl: e.target.value };
                      onChange({ ...value, items: next });
                    }}
                    placeholder="Optional logo URL..."
                    className="admin-input !py-1.5 !text-xs !bg-white"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
