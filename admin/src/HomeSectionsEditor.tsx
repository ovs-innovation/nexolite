import React, { useState } from "react";
import { Check, Plus, Trash2, Upload } from "lucide-react";
import { apiFetch, HomeSectionsSettings } from "./api";

type HomeSubTab = "achievements" | "testimonials";

export function HomeSectionsEditor({
  value,
  onChange,
  onSave,
  saving,
  savedNotice,
}: {
  value: HomeSectionsSettings;
  onChange: (next: HomeSectionsSettings) => void;
  onSave: () => Promise<void>;
  saving: boolean;
  savedNotice: string;
}) {
  const [subTab, setSubTab] = useState<HomeSubTab>("achievements");
  const [uploadingBg, setUploadingBg] = useState(false);

  const handleBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingBg(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        setUploadingBg(false);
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
        onChange({ ...value, testimonialsBackgroundImage: res.url });
      } catch {
        onChange({ ...value, testimonialsBackgroundImage: dataUrl });
      } finally {
        setUploadingBg(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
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
            Achievements &amp; Testimonials
          </h1>
          <p className="mt-1 text-sm text-[#4E535E]">
            Edit homepage achievement counters, headings, customer reviews, and
            background image.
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

      {/* Simple 2-tab switcher */}
      <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-black/[0.07] bg-white p-2">
        <button
          type="button"
          onClick={() => setSubTab("achievements")}
          className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
            subTab === "achievements"
              ? "bg-[#EA580C] text-white"
              : "text-[#4E535E] hover:bg-[#F4F5F7] hover:text-[#111317]"
          }`}
        >
          1. Achievements ({value.achievements.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab("testimonials")}
          className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
            subTab === "testimonials"
              ? "bg-[#EA580C] text-white"
              : "text-[#4E535E] hover:bg-[#F4F5F7] hover:text-[#111317]"
          }`}
        >
          2. Testimonials ({value.testimonials.length})
        </button>
      </div>

      {/* 1. ACHIEVEMENTS */}
      {subTab === "achievements" && (
        <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#111317]">
                Achievements Section
              </h2>
              <p className="text-xs text-[#7C828E]">
                Update the heading and number counters shown on the homepage.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...value,
                  achievements: [
                    ...value.achievements,
                    { target: 100, suffix: "+", label: "New Achievement" },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Card
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Heading First Part</label>
              <input
                value={value.achievementsPrefix}
                onChange={(e) =>
                  onChange({ ...value, achievementsPrefix: e.target.value })
                }
                placeholder="Achieve"
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Highlighted Part (Orange)</label>
              <input
                value={value.achievementsHighlight}
                onChange={(e) =>
                  onChange({ ...value, achievementsHighlight: e.target.value })
                }
                placeholder="ments"
                className="admin-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {value.achievements.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#EA580C]">
                    Stat #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...value,
                        achievements: value.achievements.filter(
                          (_, i) => i !== idx,
                        ),
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="admin-label">Number</label>
                    <input
                      type="number"
                      step="any"
                      value={item.target}
                      onChange={(e) => {
                        const next = [...value.achievements];
                        next[idx] = {
                          ...item,
                          target: Number(e.target.value) || 0,
                        };
                        onChange({ ...value, achievements: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Suffix (+ or %)</label>
                    <input
                      value={item.suffix}
                      onChange={(e) => {
                        const next = [...value.achievements];
                        next[idx] = { ...item, suffix: e.target.value };
                        onChange({ ...value, achievements: next });
                      }}
                      placeholder="+"
                      className="admin-input !bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="admin-label">Label</label>
                  <input
                    value={item.label}
                    onChange={(e) => {
                      const next = [...value.achievements];
                      next[idx] = { ...item, label: e.target.value };
                      onChange({ ...value, achievements: next });
                    }}
                    placeholder="e.g. Years in Business"
                    className="admin-input !bg-white"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. TESTIMONIALS */}
      {subTab === "testimonials" && (
        <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#111317]">
                Testimonials Section
              </h2>
              <p className="text-xs text-[#7C828E]">
                Manage customer quotes, names, companies, and banner background.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...value,
                  testimonials: [
                    ...value.testimonials,
                    {
                      name: "Customer Name",
                      company: "Airline / MRO Company",
                      quote: "Share customer feedback about NEXOLITE...",
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Testimonial
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Heading First Part</label>
              <input
                value={value.testimonialsPrefix}
                onChange={(e) =>
                  onChange({ ...value, testimonialsPrefix: e.target.value })
                }
                placeholder="Testi"
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Highlighted Part (Orange)</label>
              <input
                value={value.testimonialsHighlight}
                onChange={(e) =>
                  onChange({ ...value, testimonialsHighlight: e.target.value })
                }
                placeholder="monials"
                className="admin-input"
              />
            </div>
          </div>

          <div className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-3.5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="aspect-[16/10] w-full sm:w-40 overflow-hidden rounded-lg border border-black/[0.08] bg-[#111317] shrink-0">
              <img
                src={
                  value.testimonialsBackgroundImage ||
                  "/images/industry-aviation.jpg"
                }
                alt="Testimonials background"
                className="h-full w-full object-cover opacity-80"
              />
            </div>
            <div className="flex-1 min-w-0 space-y-2">
              <p className="text-xs font-semibold text-[#111317]">
                Testimonials Background Photo
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#111317] hover:bg-[#EA580C] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer transition-colors">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadingBg ? "Uploading..." : "Change Photo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleBgUpload}
                    className="hidden"
                  />
                </label>
                <input
                  value={value.testimonialsBackgroundImage}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      testimonialsBackgroundImage: e.target.value,
                    })
                  }
                  placeholder="/images/industry-aviation.jpg"
                  className="admin-input !py-1.5 !text-xs flex-1 min-w-[180px] !bg-white"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {value.testimonials.map((t, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#EA580C]">
                    Testimonial #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...value,
                        testimonials: value.testimonials.filter(
                          (_, i) => i !== idx,
                        ),
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="admin-label">Customer Name</label>
                    <input
                      value={t.name}
                      onChange={(e) => {
                        const next = [...value.testimonials];
                        next[idx] = { ...t, name: e.target.value };
                        onChange({ ...value, testimonials: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Company / Role</label>
                    <input
                      value={t.company}
                      onChange={(e) => {
                        const next = [...value.testimonials];
                        next[idx] = { ...t, company: e.target.value };
                        onChange({ ...value, testimonials: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="admin-label">Quote</label>
                  <textarea
                    rows={3}
                    value={t.quote}
                    onChange={(e) => {
                      const next = [...value.testimonials];
                      next[idx] = { ...t, quote: e.target.value };
                      onChange({ ...value, testimonials: next });
                    }}
                    className="admin-input !bg-white"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}
