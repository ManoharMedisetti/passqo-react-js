import { useState } from "react";
import { FileCheck2, Check, X, Building2, Eye } from "lucide-react";
import { AdminLayout } from "../components/AdminLayout";
import {
  AdminPageHeader,
  AdminFilterTabs,
  AdminStatusBadge,
  AdminSlideOver,
} from "../components/AdminUi";
import { INITIAL_VERIFICATION_REQUESTS } from "../data/adminMockData";

export function AdminVerificationsPage() {
  const [requests, setRequests] = useState(INITIAL_VERIFICATION_REQUESTS);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReq, setSelectedReq] = useState(null);
  const [reviewNote, setReviewNote] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const counts = {
    all: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    approved: requests.filter((r) => r.status === "approved").length,
    rejected: requests.filter((r) => r.status === "rejected").length,
  };

  const filtered = requests.filter((r) => {
    const matchesTab = filter === "all" || r.status === filter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.organiserName.toLowerCase().includes(q) ||
      r.contactName.toLowerCase().includes(q) ||
      r.city.toLowerCase().includes(q) ||
      r.gstin.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const handleDecision = (id, status) => {
    const updatedNote =
      reviewNote.trim() ||
      (status === "approved" ? "KYC documents verified and approved." : "Verification requirements not met.");
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status, note: updatedNote } : r))
    );
    setSelectedReq(null);
    setReviewNote("");
    showToast(
      status === "approved"
        ? "Organiser verification approved. Payouts enabled."
        : "Organiser verification rejected with note."
    );
  };

  return (
    <AdminLayout
      activeId="verifications"
      title="Organiser Verifications"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Search organiser, city, GSTIN..."
      toastMessage={toast}
    >
      <AdminPageHeader
        title="Organiser KYC & Verification Queue"
        subtitle="Verify business entity, PAN/GSTIN, and settlement bank details before enabling live payouts."
        actions={
          <AdminFilterTabs
            activeId={filter}
            onChange={setFilter}
            tabs={[
              { id: "all", label: "All", count: counts.all },
              { id: "pending", label: "Pending", count: counts.pending },
              { id: "approved", label: "Approved", count: counts.approved },
              { id: "rejected", label: "Rejected", count: counts.rejected },
            ]}
          />
        }
      />

      <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#f1f5f9] text-[11px] font-bold uppercase text-[#94a3b8] tracking-wider bg-[#fafafa]">
                <th className="py-3.5 px-5">Organiser</th>
                <th className="py-3.5 px-5">Entity & Tax ID</th>
                <th className="py-3.5 px-5">Settlement Bank</th>
                <th className="py-3.5 px-5">Est. Monthly Vol</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {filtered.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 text-[#0f172a] flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-[#0f172a] text-sm">{req.organiserName}</p>
                        <p className="text-[11px] text-[#64748b]">
                          {req.contactName} · {req.city} · {req.submittedAt}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    <p className="font-semibold text-[#0f172a]">{req.entityType}</p>
                    <p className="text-[11px] font-mono text-[#64748b]">{req.gstin}</p>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#475569]">{req.bankAccount}</td>
                  <td className="py-4 px-5 font-bold text-[#0f172a]">{req.expectedMonthlyVolume}</td>
                  <td className="py-4 px-5">
                    <AdminStatusBadge status={req.status} />
                  </td>
                  <td className="py-4 px-5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedReq(req);
                          setReviewNote(req.note || "");
                        }}
                        className="px-3 py-1.5 rounded-lg border border-[#e2e8f0] hover:bg-slate-100 text-xs font-semibold text-[#0f172a] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>
                      {req.status === "pending" && (
                        <button
                          type="button"
                          onClick={() => handleDecision(req.id, "approved")}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-xs text-[#64748b]">
                    No verification requests match your current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspection Slide-over Drawer */}
      <AdminSlideOver
        isOpen={Boolean(selectedReq)}
        onClose={() => setSelectedReq(null)}
        title={selectedReq?.organiserName || "Verification Details"}
        subtitle={`${selectedReq?.contactName || ""} · ${selectedReq?.email || ""}`}
        footer={
          selectedReq?.status === "pending" ? (
            <>
              <button
                type="button"
                onClick={() => handleDecision(selectedReq.id, "rejected")}
                className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reject</span>
              </button>
              <button
                type="button"
                onClick={() => handleDecision(selectedReq.id, "approved")}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Approve & Enable Payouts</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setSelectedReq(null)}
              className="px-4 py-2 rounded-xl bg-[#0f172a] text-white text-xs font-semibold cursor-pointer"
            >
              Close
            </button>
          )
        }
      >
        {selectedReq && (
          <>
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#f8fafc] border border-[#e2e8f0]">
              <div>
                <p className="text-[11px] uppercase font-bold text-[#94a3b8]">Current Status</p>
                <div className="mt-1">
                  <AdminStatusBadge status={selectedReq.status} />
                </div>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase font-bold text-[#94a3b8]">Est. Monthly Volume</p>
                <p className="text-base font-bold text-[#0f172a] mt-0.5">
                  {selectedReq.expectedMonthlyVolume}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl border border-[#e2e8f0]">
                <p className="text-[#64748b] text-[11px]">Entity Type</p>
                <p className="font-semibold text-[#0f172a] mt-0.5">{selectedReq.entityType}</p>
              </div>
              <div className="p-3 rounded-xl border border-[#e2e8f0]">
                <p className="text-[#64748b] text-[11px]">Phone</p>
                <p className="font-semibold text-[#0f172a] mt-0.5">{selectedReq.phone}</p>
              </div>
              <div className="p-3 rounded-xl border border-[#e2e8f0]">
                <p className="text-[#64748b] text-[11px]">GSTIN / VAT</p>
                <p className="font-mono font-semibold text-[#0f172a] mt-0.5">{selectedReq.gstin}</p>
              </div>
              <div className="p-3 rounded-xl border border-[#e2e8f0]">
                <p className="text-[#64748b] text-[11px]">PAN / Tax ID</p>
                <p className="font-mono font-semibold text-[#0f172a] mt-0.5">{selectedReq.pan}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#0f172a]">Submitted KYC Documents</p>
              <div className="space-y-2">
                {selectedReq.documents.map((doc) => (
                  <div
                    key={doc}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs"
                  >
                    <span className="flex items-center gap-2 font-medium text-[#0f172a]">
                      <FileCheck2 className="w-4 h-4 text-[#00C896]" />
                      {doc}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700">Attached</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#0f172a]">Reviewer Note</label>
              <textarea
                rows={3}
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                placeholder="Add compliance note or rejection reason..."
                className="w-full rounded-xl border border-[#e2e8f0] p-3 text-xs text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#00C896]/25 focus:border-[#00C896]"
              />
            </div>
          </>
        )}
      </AdminSlideOver>
    </AdminLayout>
  );
}

export default AdminVerificationsPage;
