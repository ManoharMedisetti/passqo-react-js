import { useState } from "react";
import { Check, X } from "lucide-react";
import { AdminLayout } from "../components/AdminLayout";
import { AdminPageHeader, AdminFilterTabs, AdminStatusBadge } from "../components/AdminUi";
import { INITIAL_DISPUTES } from "../data/adminMockData";

export function AdminDisputesPage() {
  const [disputes, setDisputes] = useState(INITIAL_DISPUTES);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const filtered = disputes.filter((d) => {
    const matchesTab = filter === "all" || d.status === filter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      d.orderId.toLowerCase().includes(q) ||
      d.customer.toLowerCase().includes(q) ||
      d.organiser.toLowerCase().includes(q) ||
      d.type.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const resolveDispute = (id, resolution) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "resolved" } : d))
    );
    showToast(
      resolution === "refund"
        ? "Refund issued to attendee and deducted from organiser balance."
        : "Dispute closed in favour of organiser."
    );
  };

  return (
    <AdminLayout
      activeId="disputes"
      title="Disputes & Risk"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Search order ID, customer, organiser..."
      toastMessage={toast}
    >
      <AdminPageHeader
        title="Refund Escalations, Chargebacks & Risk"
        subtitle="Resolve escalated attendee refunds, payment gateway chargebacks, and trust alerts."
        actions={
          <AdminFilterTabs
            activeId={filter}
            onChange={setFilter}
            tabs={[
              { id: "all", label: "All", count: disputes.length },
              {
                id: "open",
                label: "Open",
                count: disputes.filter((d) => d.status === "open").length,
              },
              {
                id: "resolved",
                label: "Resolved",
                count: disputes.filter((d) => d.status === "resolved").length,
              },
            ]}
          />
        }
      />

      <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#f1f5f9] text-[11px] font-bold uppercase text-[#94a3b8] tracking-wider bg-[#fafafa]">
                <th className="py-3.5 px-5">Case / Order</th>
                <th className="py-3.5 px-5">Customer & Organiser</th>
                <th className="py-3.5 px-5">Type & Reason</th>
                <th className="py-3.5 px-5">Amount</th>
                <th className="py-3.5 px-5">Severity</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Resolution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {filtered.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-5">
                    <p className="font-mono font-bold text-[#0f172a]">{d.id}</p>
                    <p className="text-[11px] font-mono text-[#64748b]">{d.orderId}</p>
                  </td>
                  <td className="py-4 px-5">
                    <p className="font-bold text-[#0f172a]">{d.customer}</p>
                    <p className="text-[11px] text-[#64748b]">vs {d.organiser}</p>
                  </td>
                  <td className="py-4 px-5 max-w-xs">
                    <p className="font-semibold text-[#0f172a]">{d.type}</p>
                    <p className="text-[11px] text-[#64748b] line-clamp-2">{d.reason}</p>
                  </td>
                  <td className="py-4 px-5 font-bold text-[#FF4E7A]">{d.amount}</td>
                  <td className="py-4 px-5">
                    <AdminStatusBadge status={d.severity} />
                  </td>
                  <td className="py-4 px-5">
                    <AdminStatusBadge status={d.status} />
                  </td>
                  <td className="py-4 px-5 text-right">
                    {d.status === "open" ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => resolveDispute(d.id, "refund")}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Issue Refund</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => resolveDispute(d.id, "dismiss")}
                          className="px-2.5 py-1.5 rounded-lg border border-[#e2e8f0] hover:bg-slate-100 text-[#0f172a] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Dismiss</span>
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] font-mono text-[#94a3b8]">Closed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDisputesPage;
