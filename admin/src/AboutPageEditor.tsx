import React, { useState } from "react";
import { Check, ExternalLink, FileText, Plus, Trash2, Upload } from "lucide-react";
import { AboutPageSettings, apiFetch, resolveDocumentUrl } from "./api";

type AboutSection =
  | "hero"
  | "story"
  | "metrics"
  | "trust"
  | "divisions";

function isPdfSource(url: string): boolean {
  const clean = url.trim().toLowerCase();
  return (
    clean.startsWith("data:application/pdf") ||
    /\.pdf($|\?)/i.test(clean) ||
    (clean.includes("/raw/upload/") && !/\.(png|jpe?g|webp|gif)($|\?)/i.test(clean))
  );
}

function ImageUploadRow({
  label,
  hint,
  value,
  onChange,
  optional = false,
  allowPdf = false,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (nextUrl: string) => void;
  optional?: boolean;
  allowPdf?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (isPdf && !allowPdf) {
      setUploadError("Please select a PNG, JPG, or WebP image file.");
      e.target.value = "";
      return;
    }

    setUploadError("");
    setUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        setUploading(false);
        return;
      }
      try {
        if (isPdf) {
          const res = await apiFetch<{ url: string }>(
            "/api/admin/uploads/technical-document",
            {
              method: "POST",
              body: JSON.stringify({
                document: dataUrl,
                fileName: file.name,
                mimeType: file.type || "application/pdf",
              }),
            },
          );
          onChange(res.url);
        } else {
          const res = await apiFetch<{ url: string }>(
            "/api/admin/uploads/product-image",
            {
              method: "POST",
              body: JSON.stringify({ image: dataUrl }),
            },
          );
          onChange(res.url);
        }
      } catch (err) {
        setUploadError(
          err instanceof Error
            ? err.message
            : "Upload failed. Check backend connection.",
        );
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const valueIsPdf = Boolean(value && isPdfSource(value));

  return (
    <div className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-3.5 flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="aspect-[16/10] w-full sm:w-40 overflow-hidden rounded-lg border border-black/[0.08] bg-white shrink-0 flex items-center justify-center">
        {valueIsPdf ? (
          <div className="flex flex-col items-center justify-center gap-1 p-2 text-center">
            <FileText className="h-6 w-6 text-[#EA580C]" />
            <span className="text-[11px] font-semibold text-[#111317]">
              PDF Attached
            </span>
            {value.startsWith("http") ? (
              <a
                href={resolveDocumentUrl(value)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#EA580C] hover:underline"
              >
                <span>Open PDF</span>
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            ) : (
              <span className="text-[10px] text-amber-700">
                Re-upload for Cloudinary link
              </span>
            )}
          </div>
        ) : value ? (
          <img
            src={value}
            alt={label}
            className="h-full w-full object-cover"
          />
        ) : optional ? (
          <span className="text-[11px] font-medium text-[#7C828E] px-2 text-center">
            No file uploaded
          </span>
        ) : (
          <img
            src="/images/hero-aviation.jpg"
            alt={label}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="flex-1 min-w-0 space-y-2">
        <div>
          <p className="text-xs font-semibold text-[#111317]">{label}</p>
          {hint ? <p className="text-[11px] text-[#7C828E]">{hint}</p> : null}
          {uploadError ? (
            <p className="mt-1 text-[11px] font-medium text-red-600">
              {uploadError}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#111317] hover:bg-[#EA580C] px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer">
            <Upload className="h-3.5 w-3.5" />
            <span>
              {uploading
                ? "Uploading..."
                : value
                  ? allowPdf
                    ? "Replace File"
                    : "Change Photo"
                  : allowPdf
                    ? "Upload Image / PDF"
                    : "Upload Photo"}
            </span>
            <input
              type="file"
              accept={allowPdf ? "image/*,.pdf,application/pdf" : "image/*"}
              onChange={handleFile}
              className="hidden"
            />
          </label>
          {optional && value ? (
            <button
              type="button"
              onClick={() => {
                setUploadError("");
                onChange("");
              }}
              className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
            >
              Remove
            </button>
          ) : null}
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              allowPdf
                ? "Cloudinary PDF or image URL..."
                : optional
                  ? "Optional image URL..."
                  : "/images/..."
            }
            className="admin-input !py-1.5 !text-xs flex-1 min-w-[160px] !bg-white"
          />
        </div>
      </div>
    </div>
  );
}

export function AboutPageEditor({
  value,
  onChange,
  onSave,
  saving,
  savedNotice,
}: {
  value: AboutPageSettings;
  onChange: (next: AboutPageSettings) => void;
  onSave: () => Promise<void>;
  saving: boolean;
  savedNotice: string;
}) {
  const [section, setSection] = useState<AboutSection>("hero");

  const tabs: { id: AboutSection; label: string }[] = [
    { id: "hero", label: "1. Top Banner" },
    { id: "story", label: "2. Story & Photos" },
    { id: "metrics", label: "3. Numbers & Timeline" },
    { id: "trust", label: "4. Certificates & Benefits" },
    { id: "divisions", label: "5. Divisions & Bottom CTA" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl">
      {/* Header + Save */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#111317]">About Page</h1>
          <p className="mt-1 text-sm text-[#4E535E]">
            Choose a section below to easily edit headings, text, milestones,
            and photos shown on your About Us page.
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
            {saving ? "Saving..." : "Save About Page"}
          </button>
        </div>
      </div>

      {/* Simple section picker */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-black/[0.07] bg-white p-2">
        {tabs.map((t) => {
          const active = section === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                active
                  ? "bg-[#EA580C] text-white"
                  : "text-[#4E535E] hover:bg-[#F4F5F7] hover:text-[#111317]"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* 1. TOP BANNER */}
      {section === "hero" && (
        <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-[#111317]">
              Top Introduction &amp; Hero Photo
            </h2>
            <p className="text-xs text-[#7C828E]">
              Shown right at the top when visitors open the About Us page.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="admin-label">Small Top Badge</label>
              <input
                value={value.heroBadgePrefix}
                onChange={(e) =>
                  onChange({ ...value, heroBadgePrefix: e.target.value })
                }
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Heading Start</label>
              <input
                value={value.heroTitle}
                onChange={(e) =>
                  onChange({ ...value, heroTitle: e.target.value })
                }
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Highlighted Word (Orange)</label>
              <input
                value={value.heroHighlight}
                onChange={(e) =>
                  onChange({ ...value, heroHighlight: e.target.value })
                }
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Heading End</label>
              <input
                value={value.heroSuffix}
                onChange={(e) =>
                  onChange({ ...value, heroSuffix: e.target.value })
                }
                className="admin-input"
              />
            </div>
          </div>

          <div>
            <label className="admin-label">Introduction Paragraph</label>
            <p className="text-[11px] text-[#7C828E] mb-1.5">
              Appears right after your company name.
            </p>
            <textarea
              rows={3}
              value={value.heroSubtitle}
              onChange={(e) =>
                onChange({ ...value, heroSubtitle: e.target.value })
              }
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">
              Key Highlight Points (one per line)
            </label>
            <textarea
              rows={3}
              value={value.heroBullets.join("\n")}
              onChange={(e) =>
                onChange({
                  ...value,
                  heroBullets: e.target.value
                    .split("\n")
                    .map((s) => s.trimStart()),
                })
              }
              className="admin-input"
            />
          </div>

          <ImageUploadRow
            label="Top Hero Photo"
            hint="Recommended landscape image (16:10)"
            value={value.heroImage}
            onChange={(url) => onChange({ ...value, heroImage: url })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="admin-label">Photo Badge Small Label</label>
              <input
                value={value.heroCardEyebrow}
                onChange={(e) =>
                  onChange({ ...value, heroCardEyebrow: e.target.value })
                }
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Photo Badge Main Text</label>
              <input
                value={value.heroCardTitle}
                onChange={(e) =>
                  onChange({ ...value, heroCardTitle: e.target.value })
                }
                className="admin-input"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. STORY & PHOTOS */}
      {section === "story" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-[#111317]">
                Who We Are Section &amp; Photos
              </h2>
              <p className="text-xs text-[#7C828E]">
                Update the company story heading, two showcase images, and tabs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="admin-label">Small Label</label>
                <input
                  value={value.storyEyebrow}
                  onChange={(e) =>
                    onChange({ ...value, storyEyebrow: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label">Section Heading</label>
                <input
                  value={value.storyHeading}
                  onChange={(e) =>
                    onChange({ ...value, storyHeading: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <ImageUploadRow
                label="Main Vertical Photo (Left)"
                value={value.storyPrimaryImage}
                onChange={(url) =>
                  onChange({ ...value, storyPrimaryImage: url })
                }
              />
              <ImageUploadRow
                label="Square Photo (Right)"
                value={value.storySecondaryImage}
                onChange={(url) =>
                  onChange({ ...value, storySecondaryImage: url })
                }
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="admin-label">Dark Callout Box Title</label>
                <input
                  value={value.storyBadgeTitle}
                  onChange={(e) =>
                    onChange({ ...value, storyBadgeTitle: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div>
                <label className="admin-label">
                  Dark Callout Box Description
                </label>
                <input
                  value={value.storyBadgeDesc}
                  onChange={(e) =>
                    onChange({ ...value, storyBadgeDesc: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <h3 className="text-base font-semibold text-[#111317]">
              Story Tabs (Mission / Quality / Logistics)
            </h3>
            <div className="space-y-4">
              {value.pillars.map((pillar, idx) => (
                <div
                  key={pillar.id || idx}
                  className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="admin-label">Tab Button Name</label>
                      <input
                        value={pillar.label}
                        onChange={(e) => {
                          const next = [...value.pillars];
                          next[idx] = { ...pillar, label: e.target.value };
                          onChange({ ...value, pillars: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="admin-label">Tab Heading</label>
                      <input
                        value={pillar.heading}
                        onChange={(e) => {
                          const next = [...value.pillars];
                          next[idx] = { ...pillar, heading: e.target.value };
                          onChange({ ...value, pillars: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="admin-label">Description</label>
                    <textarea
                      rows={2}
                      value={pillar.body}
                      onChange={(e) => {
                        const next = [...value.pillars];
                        next[idx] = { ...pillar, body: e.target.value };
                        onChange({ ...value, pillars: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                  <div>
                    <label className="admin-label">
                      Bullet Points (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={pillar.bullets.join("\n")}
                      onChange={(e) => {
                        const next = [...value.pillars];
                        next[idx] = {
                          ...pillar,
                          bullets: e.target.value
                            .split("\n")
                            .map((s) => s.trimStart()),
                        };
                        onChange({ ...value, pillars: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. NUMBERS & TIMELINE */}
      {section === "metrics" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#111317]">
                Key Numbers Strip
              </h2>
              <p className="text-xs text-[#7C828E]">
                The 4 animated statistic cards displayed below the top banner.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {value.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-3"
                >
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="admin-label">Number</label>
                      <input
                        type="number"
                        step="any"
                        value={m.value}
                        onChange={(e) => {
                          const next = [...value.metrics];
                          next[idx] = {
                            ...m,
                            value: Number(e.target.value) || 0,
                          };
                          onChange({ ...value, metrics: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Suffix (+ / %)</label>
                      <input
                        value={m.suffix}
                        onChange={(e) => {
                          const next = [...value.metrics];
                          next[idx] = { ...m, suffix: e.target.value };
                          onChange({ ...value, metrics: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Decimals</label>
                      <input
                        type="number"
                        min={0}
                        max={2}
                        value={m.decimals}
                        onChange={(e) => {
                          const next = [...value.metrics];
                          next[idx] = {
                            ...m,
                            decimals: Number(e.target.value) || 0,
                          };
                          onChange({ ...value, metrics: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="admin-label">Label</label>
                    <input
                      value={m.label}
                      onChange={(e) => {
                        const next = [...value.metrics];
                        next[idx] = { ...m, label: e.target.value };
                        onChange({ ...value, metrics: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-[#111317]">
                  Company Story Timeline
                </h2>
                <p className="text-xs text-[#7C828E]">
                  Year-by-year milestones shown on the About page.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...value,
                    milestones: [
                      ...value.milestones,
                      {
                        year: "2027",
                        badge: "Milestone",
                        title: "New Achievement",
                        desc: "Describe this milestone...",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Milestone
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="admin-label">Small Label</label>
                <input
                  value={value.timelineEyebrow}
                  onChange={(e) =>
                    onChange({ ...value, timelineEyebrow: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label">Timeline Heading</label>
                <input
                  value={value.timelineHeading}
                  onChange={(e) =>
                    onChange({ ...value, timelineHeading: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
            </div>

            <div className="space-y-3">
              {value.milestones.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#EA580C]">
                      Milestone #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...value,
                          milestones: value.milestones.filter(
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
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="admin-label">Year</label>
                      <input
                        value={item.year}
                        onChange={(e) => {
                          const next = [...value.milestones];
                          next[idx] = { ...item, year: e.target.value };
                          onChange({ ...value, milestones: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Tag</label>
                      <input
                        value={item.badge}
                        onChange={(e) => {
                          const next = [...value.milestones];
                          next[idx] = { ...item, badge: e.target.value };
                          onChange({ ...value, milestones: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="admin-label">Title</label>
                      <input
                        value={item.title}
                        onChange={(e) => {
                          const next = [...value.milestones];
                          next[idx] = { ...item, title: e.target.value };
                          onChange({ ...value, milestones: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="admin-label">Description</label>
                    <textarea
                      rows={2}
                      value={item.desc}
                      onChange={(e) => {
                        const next = [...value.milestones];
                        next[idx] = { ...item, desc: e.target.value };
                        onChange({ ...value, milestones: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. CERTIFICATES & BENEFITS */}
      {section === "trust" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-[#111317]">
                  Certificates &amp; Compliance Cards
                </h2>
                <p className="text-xs text-[#7C828E]">
                  Show airworthiness and quality certifications.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...value,
                    certificates: [
                      ...value.certificates,
                      {
                        code: "CERT",
                        title: "Certificate Title",
                        desc: "Short compliance description...",
                        image: "",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Certificate
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="admin-label">Small Label</label>
                <input
                  value={value.certEyebrow}
                  onChange={(e) =>
                    onChange({ ...value, certEyebrow: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label">Section Heading</label>
                <input
                  value={value.certHeading}
                  onChange={(e) =>
                    onChange({ ...value, certHeading: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
            </div>
            <div>
              <label className="admin-label">Section Subtitle</label>
              <input
                value={value.certSubtitle}
                onChange={(e) =>
                  onChange({ ...value, certSubtitle: e.target.value })
                }
                className="admin-input"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {value.certificates.map((cert, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#EA580C]">
                      Card #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...value,
                          certificates: value.certificates.filter(
                            (_, i) => i !== idx,
                          ),
                        })
                      }
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="admin-label">Code</label>
                      <input
                        value={cert.code}
                        onChange={(e) => {
                          const next = [...value.certificates];
                          next[idx] = { ...cert, code: e.target.value };
                          onChange({ ...value, certificates: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="admin-label">Title</label>
                      <input
                        value={cert.title}
                        onChange={(e) => {
                          const next = [...value.certificates];
                          next[idx] = { ...cert, title: e.target.value };
                          onChange({ ...value, certificates: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="admin-label">Description</label>
                    <textarea
                      rows={2}
                      value={cert.desc}
                      onChange={(e) => {
                        const next = [...value.certificates];
                        next[idx] = { ...cert, desc: e.target.value };
                        onChange({ ...value, certificates: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                  <ImageUploadRow
                    label="Certificate Image or PDF (Optional)"
                    hint="Upload a certificate image (PNG/JPG) or PDF document."
                    value={cert.image || ""}
                    optional
                    allowPdf
                    onChange={(url) => {
                      const next = [...value.certificates];
                      next[idx] = { ...cert, image: url };
                      onChange({ ...value, certificates: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-[#111317]">
                  Benefits of Buying from NEXOLITE
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...value,
                    benefits: [
                      ...value.benefits,
                      {
                        title: "Key Benefit",
                        desc: "Explain why customers prefer NEXOLITE...",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Benefit
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="admin-label">Small Label</label>
                <input
                  value={value.benefitsEyebrow}
                  onChange={(e) =>
                    onChange({ ...value, benefitsEyebrow: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label">Section Heading</label>
                <input
                  value={value.benefitsHeading}
                  onChange={(e) =>
                    onChange({ ...value, benefitsHeading: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {value.benefits.map((b, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#EA580C]">
                      Benefit #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...value,
                          benefits: value.benefits.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div>
                    <label className="admin-label">Title</label>
                    <input
                      value={b.title}
                      onChange={(e) => {
                        const next = [...value.benefits];
                        next[idx] = { ...b, title: e.target.value };
                        onChange({ ...value, benefits: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Description</label>
                    <textarea
                      rows={2}
                      value={b.desc}
                      onChange={(e) => {
                        const next = [...value.benefits];
                        next[idx] = { ...b, desc: e.target.value };
                        onChange({ ...value, benefits: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. DIVISIONS & BOTTOM CTA */}
      {section === "divisions" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-[#111317]">
                  Core Inventory Divisions
                </h2>
                <p className="text-xs text-[#7C828E]">
                  The 4 showcase cards with product division photos.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...value,
                    divisions: [
                      ...value.divisions,
                      {
                        eyebrow: "DIVISION TAG",
                        title: "New Division",
                        desc: "Short summary...",
                        image: "/images/prod-turbine-blade.jpg",
                        href: "/products",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Division
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="admin-label">Small Label</label>
                <input
                  value={value.divisionsEyebrow}
                  onChange={(e) =>
                    onChange({ ...value, divisionsEyebrow: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label">Section Heading</label>
                <input
                  value={value.divisionsHeading}
                  onChange={(e) =>
                    onChange({ ...value, divisionsHeading: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
            </div>

            <div className="space-y-4">
              {value.divisions.map((div, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#EA580C]">
                      Division #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...value,
                          divisions: value.divisions.filter(
                            (_, i) => i !== idx,
                          ),
                        })
                      }
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="admin-label">Small Tag</label>
                      <input
                        value={div.eyebrow}
                        onChange={(e) => {
                          const next = [...value.divisions];
                          next[idx] = { ...div, eyebrow: e.target.value };
                          onChange({ ...value, divisions: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Title</label>
                      <input
                        value={div.title}
                        onChange={(e) => {
                          const next = [...value.divisions];
                          next[idx] = { ...div, title: e.target.value };
                          onChange({ ...value, divisions: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Link URL</label>
                      <input
                        value={div.href}
                        onChange={(e) => {
                          const next = [...value.divisions];
                          next[idx] = { ...div, href: e.target.value };
                          onChange({ ...value, divisions: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="admin-label">Description</label>
                    <input
                      value={div.desc}
                      onChange={(e) => {
                        const next = [...value.divisions];
                        next[idx] = { ...div, desc: e.target.value };
                        onChange({ ...value, divisions: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                  <ImageUploadRow
                    label="Division Photo"
                    value={div.image}
                    onChange={(url) => {
                      const next = [...value.divisions];
                      next[idx] = { ...div, image: url };
                      onChange({ ...value, divisions: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#111317]">
              Procurement Workflow (4 Steps)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="admin-label">Small Label</label>
                <input
                  value={value.workflowEyebrow}
                  onChange={(e) =>
                    onChange({ ...value, workflowEyebrow: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label">Section Heading</label>
                <input
                  value={value.workflowHeading}
                  onChange={(e) =>
                    onChange({ ...value, workflowHeading: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {value.workflowSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-2.5"
                >
                  <div className="grid grid-cols-4 gap-2">
                    <div>
                      <label className="admin-label">Step</label>
                      <input
                        value={step.step}
                        onChange={(e) => {
                          const next = [...value.workflowSteps];
                          next[idx] = { ...step, step: e.target.value };
                          onChange({ ...value, workflowSteps: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                    <div className="col-span-3">
                      <label className="admin-label">Title</label>
                      <input
                        value={step.title}
                        onChange={(e) => {
                          const next = [...value.workflowSteps];
                          next[idx] = { ...step, title: e.target.value };
                          onChange({ ...value, workflowSteps: next });
                        }}
                        className="admin-input !bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="admin-label">Description</label>
                    <textarea
                      rows={2}
                      value={step.desc}
                      onChange={(e) => {
                        const next = [...value.workflowSteps];
                        next[idx] = { ...step, desc: e.target.value };
                        onChange({ ...value, workflowSteps: next });
                      }}
                      className="admin-input !bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#111317]">
                Bottom Call-to-Action Banner
              </h2>
              <p className="text-xs text-[#7C828E]">
                Dark banner shown at the bottom of the About page.
              </p>
            </div>
            <div>
              <label className="admin-label">Banner Heading</label>
              <input
                value={value.ctaHeading}
                onChange={(e) =>
                  onChange({ ...value, ctaHeading: e.target.value })
                }
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Banner Subtitle</label>
              <textarea
                rows={2}
                value={value.ctaSubtitle}
                onChange={(e) =>
                  onChange({ ...value, ctaSubtitle: e.target.value })
                }
                className="admin-input"
              />
            </div>
            <ImageUploadRow
              label="Bottom Banner Background Photo"
              value={value.ctaBannerImage}
              onChange={(url) => onChange({ ...value, ctaBannerImage: url })}
            />
          </div>
        </div>
      )}

      {/* Bottom Save */}
      <div className="flex items-center justify-end gap-3 pt-2">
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
          {saving ? "Saving..." : "Save About Page"}
        </button>
      </div>
    </form>
  );
}
