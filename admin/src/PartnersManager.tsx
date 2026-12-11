import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Handshake,
  MapPin,
  Phone,
  Plus,
  Search,
  Store,
  Trash2,
  UserPlus,
  X,
} from "lucide-react";
import {
  apiFetch,
  PartnershipApplication,
  PartnerType,
  RegisteredPartner,
} from "./api";

interface PartnersManagerProps {
  registeredPartners: RegisteredPartner[];
  onChangeRegistered: React.Dispatch<React.SetStateAction<RegisteredPartner[]>>;
  applications: PartnershipApplication[];
  onChangeApplications: React.Dispatch<
    React.SetStateAction<PartnershipApplication[]>
  >;
}

export function PartnersManager({
  registeredPartners,
  onChangeRegistered,
  applications,
  onChangeApplications,
}: PartnersManagerProps) {
  const [name, setName] = useState("");
  const [partnerType, setPartnerType] =
    useState<PartnerType>("Distributorship");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [confirmTarget, setConfirmTarget] = useState<
    | { kind: "registered"; partner: RegisteredPartner }
    | { kind: "application"; item: PartnershipApplication }
    | null
  >(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!confirmTarget) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !deleting) {
        setConfirmTarget(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [confirmTarget, deleting]);

  const handleAddPartner = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    if (!name.trim()) {
      setError("Please enter the distributor or dealer name.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await apiFetch<RegisteredPartner>(
        "/api/admin/registered-partners",
        {
          method: "POST",
          body: JSON.stringify({
            name: name.trim(),
            partnerType,
            address: address.trim(),
            mobile: mobile.trim(),
          }),
        },
      );
      onChangeRegistered((prev) => [created, ...prev]);
      setName("");
      setAddress("");
      setMobile("");
      setNotice(`Added "${created.name}" (${created.partnerType}).`);
      setTimeout(() => setNotice(""), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add partner");
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmTarget) return;
    setDeleting(true);
    setError("");
    try {
      if (confirmTarget.kind === "registered") {
        const target = confirmTarget.partner;
        await apiFetch(`/api/admin/registered-partners/${target.id}`, {
          method: "DELETE",
        });
        onChangeRegistered((prev) => prev.filter((p) => p.id !== target.id));
        setNotice(`Removed "${target.name}" from registered partners.`);
      } else {
        const target = confirmTarget.item;
        await apiFetch(`/api/admin/partners/${target.id}`, {
          method: "DELETE",
        });
        onChangeApplications((prev) => prev.filter((a) => a.id !== target.id));
        setNotice(`Deleted application from "${target.name}".`);
      }
      setTimeout(() => setNotice(""), 3000);
      setConfirmTarget(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
      setConfirmTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const handleApproveApplication = async (appItem: PartnershipApplication) => {
    setError("");
    setNotice("");
    try {
      const created = await apiFetch<RegisteredPartner>(
        "/api/admin/registered-partners",
        {
          method: "POST",
          body: JSON.stringify({
            name: appItem.name,
            partnerType: appItem.partnerType,
            address: appItem.address,
            mobile: appItem.mobile,
          }),
        },
      );
      onChangeRegistered((prev) => [created, ...prev]);

      const updatedApp = await apiFetch<PartnershipApplication>(
        `/api/admin/partners/${appItem.id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ status: "approved" }),
        },
      );
      onChangeApplications((prev) =>
        prev.map((a) => (a.id === appItem.id ? updatedApp : a)),
      );
      setNotice(`"${appItem.name}" added to Registered Partners.`);
      setTimeout(() => setNotice(""), 3000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to approve partner",
      );
    }
  };

  const handleStatusChange = async (
    id: string,
    status: PartnershipApplication["status"],
  ) => {
    const updated = await apiFetch<PartnershipApplication>(
      `/api/admin/partners/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify({ status }),
      },
    );
    onChangeApplications((prev) => prev.map((a) => (a.id === id ? updated : a)));
  };

  const filteredPartners = registeredPartners.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.partnerType.toLowerCase().includes(q) ||
      (p.address || "").toLowerCase().includes(q) ||
      (p.mobile || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111317] tracking-tight">
            Our Partners (Distributor &amp; Dealer)
          </h1>
          <p className="text-sm text-[#4E535E] mt-1">
            Add or remove already-registered distributors &amp; dealers shown on
            the Our Partner page, and review new partnership applications.
          </p>
        </div>
      </div>

      {/* Add Registered Distributor / Dealer Form */}
      <form
        onSubmit={handleAddPartner}
        className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4 shadow-xs"
      >
        <div className="flex items-center justify-between gap-2 border-b border-black/[0.06] pb-3">
          <div className="flex items-center gap-2">
            <Handshake className="h-5 w-5 text-[#EA580C]" />
            <h2 className="text-base font-bold text-[#111317]">
              Add Registered Distributor / Dealer
            </h2>
          </div>
          {notice ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {notice}
            </span>
          ) : null}
        </div>

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div>
            <label className="admin-label">Distributor / Partner Name *</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Apex Aero Supplies Pvt. Ltd."
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Type of Partner *</label>
            <select
              value={partnerType}
              onChange={(e) => setPartnerType(e.target.value as PartnerType)}
              className="admin-input"
            >
              <option value="Distributorship">Distributor</option>
              <option value="Dealership">Dealer</option>
            </select>
          </div>

          <div>
            <label className="admin-label">City / Address (Optional)</label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="City, State"
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Mobile Number (Optional)</label>
            <input
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 ..."
              className="admin-input"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="admin-btn-primary inline-flex items-center gap-1.5"
          >
            <Plus className="h-4 w-4" />
            <span>{submitting ? "Adding..." : "Add Partner"}</span>
          </button>
        </div>
      </form>

      {/* Registered Partners List */}
      <div className="rounded-2xl border border-black/[0.08] bg-white overflow-hidden shadow-xs">
        <div className="p-4 sm:p-5 border-b border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#111317]">
              Registered Distributor &amp; Dealer ({registeredPartners.length})
            </h2>
            <p className="text-xs text-[#7C828E] mt-0.5">
              These registered names appear on the public Our Partner page.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 text-[#7C828E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search partner name..."
              className="admin-input !pl-9 py-2 text-xs"
            />
          </div>
        </div>

        {filteredPartners.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#7C828E]">
            {registeredPartners.length === 0
              ? "No registered distributors or dealers added yet. Add one above."
              : "No partners match your search."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F4F5F7] text-[11px] uppercase tracking-wider text-[#4E535E]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Partner Name</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Address</th>
                  <th className="px-4 py-3 font-semibold">Mobile</th>
                  <th className="px-4 py-3 font-semibold">Added</th>
                  <th className="px-4 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {filteredPartners.map((partner) => (
                  <tr key={partner.id} className="hover:bg-[#FAFAFA]">
                    <td className="px-4 py-3 font-semibold text-[#111317]">
                      {partner.name}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${partner.partnerType === "Distributorship"
                            ? "bg-orange-50 text-[#C2410C] border border-orange-200"
                            : "bg-slate-100 text-[#111317] border border-slate-200"
                          }`}
                      >
                        {partner.partnerType === "Distributorship" ? (
                          <Building2 className="h-3 w-3" />
                        ) : (
                          <Store className="h-3 w-3" />
                        )}
                        {partner.partnerType === "Distributorship"
                          ? "Distributor"
                          : "Dealer"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#4E535E]">
                      {partner.address || <span className="text-[#9CA3AF]">—</span>}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#4E535E] whitespace-nowrap">
                      {partner.mobile || <span className="text-[#9CA3AF]">—</span>}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#7C828E] whitespace-nowrap">
                      {partner.createdAt}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmTarget({ kind: "registered", partner })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Partnership Form Applications */}
      <div className="rounded-2xl border border-black/[0.08] bg-white overflow-hidden shadow-xs">
        <div className="p-4 sm:p-5 border-b border-black/[0.06]">
          <h2 className="text-base font-bold text-[#111317]">
            Partnership Form Applications ({applications.length})
          </h2>
          <p className="text-xs text-[#7C828E] mt-0.5">
            Applications submitted from the Our Partner page (also sent to admin
            email). You can approve any applicant directly into Registered
            Partners.
          </p>
        </div>

        {applications.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#7C828E]">
            No partnership applications received yet.
          </div>
        ) : (
          <div className="divide-y divide-black/[0.06]">
            {applications.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#7C828E]">
                      {item.id}
                    </span>
                    <span className="font-bold text-[#111317] text-sm">
                      {item.name}
                    </span>
                    <span className="rounded-full bg-[#FFF6EC] border border-[#FDBA74]/60 px-2.5 py-0.5 text-xs font-semibold text-[#C2410C]">
                      {item.partnerType}
                    </span>
                    <span className="text-xs text-[#7C828E]">
                      {item.createdAt}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4E535E]">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#EA580C]" />
                      {item.mobile}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                      {item.address}
                    </span>
                    {item.email ? <span>{item.email}</span> : null}
                  </div>
                  {item.notes ? (
                    <p className="text-xs text-[#4E535E] italic">
                      Notes: {item.notes}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    value={item.status}
                    onChange={(e) =>
                      handleStatusChange(
                        item.id,
                        e.target.value as PartnershipApplication["status"],
                      )
                    }
                    className="rounded-lg border border-black/[0.12] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#111317]"
                  >
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  {item.status !== "approved" ? (
                    <button
                      type="button"
                      onClick={() => handleApproveApplication(item)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#111317] hover:bg-[#EA580C] px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      <span>Add to Registered</span>
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={() =>
                      setConfirmTarget({ kind: "application", item })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 px-2.5 py-1.5 text-xs font-semibold text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Centered Confirmation Popup */}
      {confirmTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
          onClick={() => {
            if (!deleting) setConfirmTarget(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-confirm-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-black/[0.08] bg-white shadow-2xl overflow-hidden animate-[adminReveal_0.18s_ease-out]"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 border border-red-100 text-[#E50914]">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setConfirmTarget(null)}
                  aria-label="Close dialog"
                  className="rounded-lg p-1.5 text-[#7C828E] hover:bg-[#F4F5F7] hover:text-[#111317] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <h3
                  id="partner-confirm-title"
                  className="text-lg font-bold text-[#111317]"
                >
                  {confirmTarget.kind === "registered"
                    ? "Remove Registered Partner?"
                    : "Delete Partnership Application?"}
                </h3>
                <p className="text-sm text-[#4E535E] leading-relaxed">
                  {confirmTarget.kind === "registered" ? (
                    <>
                      Are you sure you want to remove{" "}
                      <span className="font-semibold text-[#111317]">
                        {confirmTarget.partner.name}
                      </span>{" "}
                      ({confirmTarget.partner.partnerType})? They will no
                      longer appear on the public Our Partner page.
                    </>
                  ) : (
                    <>
                      Are you sure you want to delete the{" "}
                      <span className="font-semibold text-[#111317]">
                        {confirmTarget.item.partnerType}
                      </span>{" "}
                      application from{" "}
                      <span className="font-semibold text-[#111317]">
                        {confirmTarget.item.name}
                      </span>
                      ? This action cannot be undone.
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="bg-[#F4F5F7]/80 border-t border-black/[0.06] px-6 py-4 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmTarget(null)}
                className="rounded-xl border border-black/[0.12] bg-white hover:bg-[#F4F5F7] px-4 py-2 text-sm font-semibold text-[#111317] transition-colors cursor-pointer disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#E50914] hover:bg-red-700 px-5 py-2 text-sm font-semibold text-white transition-colors cursor-pointer disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" />
                <span>
                  {deleting
                    ? "Removing..."
                    : confirmTarget.kind === "registered"
                      ? "Remove Partner"
                      : "Delete Application"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
