import React, { useState } from "react";
import { Check, Plus, Settings, Trash2 } from "lucide-react";
import { ContactPageSettings } from "./api";

type ContactSection = "header" | "highlights" | "faqs";

export function ContactPageEditor({
  value,
  onChange,
  onSave,
  saving,
  savedNotice,
  onOpenWebsiteSettings,
}: {
  value: ContactPageSettings;
  onChange: (next: ContactPageSettings) => void;
  onSave: () => Promise<void>;
  saving: boolean;
  savedNotice: string;
  onOpenWebsiteSettings: () => void;
}) {
  const [section, setSection] = useState<ContactSection>("header");

  const tabs: { id: ContactSection; label: string }[] = [
    { id: "header", label: "1. Header, Hours & Form" },
    { id: "highlights", label: "2. Service Highlights" },
    { id: "faqs", label: "3. Questions & FAQs" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#111317]">Contact Page</h1>
          <p className="mt-1 text-sm text-[#4E535E]">
            Edit headings, working hours, service highlights, and FAQs shown on
            your Contact Us page.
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
            {saving ? "Saving..." : "Save Contact Page"}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-black/[0.07] bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4E535E]">
        <span>
          Need to change phone numbers, WhatsApp, email, or office addresses?
        </span>
        <button
          type="button"
          onClick={onOpenWebsiteSettings}
          className="inline-flex items-center gap-1.5 font-semibold text-[#EA580C] hover:underline"
        >
          <Settings className="h-3.5 w-3.5" />
          Open Website Settings →
        </button>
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

      {/* 1. HEADER, HOURS & FORM */}
      {section === "header" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#111317]">
                Top Banner Copy
              </h2>
              <p className="text-xs text-[#7C828E]">
                Main headline and introduction displayed at the top of /contact.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="admin-label">Small Top Badge</label>
                <input
                  value={value.heroBadge}
                  onChange={(e) =>
                    onChange({ ...value, heroBadge: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div>
                <label className="admin-label">Headline Start</label>
                <input
                  value={value.heroTitle}
                  onChange={(e) =>
                    onChange({ ...value, heroTitle: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div>
                <label className="admin-label">
                  Highlighted Phrase (Orange)
                </label>
                <input
                  value={value.heroHighlight}
                  onChange={(e) =>
                    onChange({ ...value, heroHighlight: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
            </div>

            <div>
              <label className="admin-label">Subtitle Paragraph</label>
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
                Top Feature Pills (one per line)
              </label>
              <textarea
                rows={3}
                value={value.heroBadges.join("\n")}
                onChange={(e) =>
                  onChange({
                    ...value,
                    heroBadges: e.target.value
                      .split("\n")
                      .map((s) => s.trimStart()),
                  })
                }
                className="admin-input"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#111317]">
              Working Hours &amp; Form Title
            </h2>

            <div>
              <label className="admin-label">Working Hours &amp; AOG Line</label>
              <input
                value={value.officeHoursText}
                onChange={(e) =>
                  onChange({ ...value, officeHoursText: e.target.value })
                }
                placeholder="Mon – Sat: 8:00 AM – 8:00 PM IST • 24/7 AOG Priority"
                className="admin-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="admin-label">Form Small Label</label>
                <input
                  value={value.formEyebrow}
                  onChange={(e) =>
                    onChange({ ...value, formEyebrow: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label">Form Heading</label>
                <input
                  value={value.formHeading}
                  onChange={(e) =>
                    onChange({ ...value, formHeading: e.target.value })
                  }
                  className="admin-input"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. SERVICE HIGHLIGHTS */}
      {section === "highlights" && (
        <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#111317]">
                Supporting Desk Highlights
              </h2>
              <p className="text-xs text-[#7C828E]">
                Cards shown below the Contact form highlighting response speed
                and dispatch standards.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...value,
                  highlights: [
                    ...value.highlights,
                    {
                      title: "New Highlight",
                      desc: "Short supporting description...",
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Card
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {value.highlights.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#EA580C]">
                    Card #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...value,
                        highlights: value.highlights.filter(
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
                <div>
                  <label className="admin-label">Title</label>
                  <input
                    value={item.title}
                    onChange={(e) => {
                      const next = [...value.highlights];
                      next[idx] = { ...item, title: e.target.value };
                      onChange({ ...value, highlights: next });
                    }}
                    className="admin-input !bg-white"
                  />
                </div>
                <div>
                  <label className="admin-label">Description</label>
                  <textarea
                    rows={3}
                    value={item.desc}
                    onChange={(e) => {
                      const next = [...value.highlights];
                      next[idx] = { ...item, desc: e.target.value };
                      onChange({ ...value, highlights: next });
                    }}
                    className="admin-input !bg-white"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. FAQS */}
      {section === "faqs" && (
        <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#111317]">
                Procurement &amp; Dispatch FAQs
              </h2>
              <p className="text-xs text-[#7C828E]">
                Add, update, or remove questions shown at the bottom of the
                Contact page.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...value,
                  faqs: [
                    ...value.faqs,
                    {
                      q: "New Question?",
                      a: "Clear answer for customers...",
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Question
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="admin-label">Small Label</label>
              <input
                value={value.faqEyebrow}
                onChange={(e) =>
                  onChange({ ...value, faqEyebrow: e.target.value })
                }
                className="admin-input"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="admin-label">FAQ Section Heading</label>
              <input
                value={value.faqHeading}
                onChange={(e) =>
                  onChange({ ...value, faqHeading: e.target.value })
                }
                className="admin-input"
              />
            </div>
          </div>

          <div className="space-y-3">
            {value.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/50 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#EA580C]">
                    FAQ #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...value,
                        faqs: value.faqs.filter((_, i) => i !== idx),
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
                <div>
                  <label className="admin-label">Question</label>
                  <input
                    value={faq.q}
                    onChange={(e) => {
                      const next = [...value.faqs];
                      next[idx] = { ...faq, q: e.target.value };
                      onChange({ ...value, faqs: next });
                    }}
                    className="admin-input !bg-white"
                  />
                </div>
                <div>
                  <label className="admin-label">Answer</label>
                  <textarea
                    rows={2}
                    value={faq.a}
                    onChange={(e) => {
                      const next = [...value.faqs];
                      next[idx] = { ...faq, a: e.target.value };
                      onChange({ ...value, faqs: next });
                    }}
                    className="admin-input !bg-white"
                  />
                </div>
              </div>
            ))}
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
          {saving ? "Saving..." : "Save Contact Page"}
        </button>
      </div>
    </form>
  );
}
