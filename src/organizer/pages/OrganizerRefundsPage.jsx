import { useState } from "react";
import { getUser } from "@/lib/auth/storage";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

export function OrganizerRefundsPage() {
  const [user] = useState(() => getUser() || { name: "man events", email: "manohar@passqo.com" });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmRefund, setConfirmRefund] = useState(null);
  const [toastMsg, setToastMsg] = useState("");

  const [refunds, setRefunds] = useState([
    {
      id: "ref-1",
      orderId: "#PQ-88941",
      customer: "Sarah Jenkins",
      event: "guopi (Copy)",
      amount: "€25.00",
      reason: "Flight cancelation due to weather",
      status: "pending",
    },
    {
      id: "ref-2",
      orderId: "#PQ-76100",
      customer: "Marcus Vance",
      event: "dsp Live in Dublin",
      amount: "€45.00",
      reason: "Duplicate purchase",
      status: "refunded",
    },
    {
      id: "ref-3",
      orderId: "#PQ-99120",
      customer: "Liam O'Connor",
      event: "Suncoast Electronic Beat 2026",
      amount: "€75.00",
      reason: "Scheduling conflict with work trip",
      status: "pending",
    },
  ]);

  const handleRefund = (id, approved) => {
    setRefunds((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: approved ? "refunded" : "declined" } : r
      )
    );
    setToastMsg(
      approved
        ? "Refund processed successfully to customer card!"
        : "Refund request declined."
    );
    setConfirmRefund(null);
    setTimeout(() => setToastMsg(""), 2500);
  };

  const filteredRefunds = refunds.filter((r) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      r.customer.toLowerCase().includes(q) ||
      r.orderId.toLowerCase().includes(q) ||
      r.event.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (statusFilter === "all") return true;
    return r.status === statusFilter;
  });

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="refunds"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Refunds"
        subtitle="Review cancellation requests and issue refunds safely"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-12 space-y-6">

        {/* Action Header */}
        <section className="bg-white rounded-3xl border border-[#EDE8E1] p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0F172A] tracking-tight">
              Refunds &amp; Cancellations
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              Review customer cancellation requests, chargebacks, and automated refunds
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: `All (${refunds.length})` },
              { id: "pending", label: `Pending (${refunds.filter((r) => r.status === "pending").length})` },
              { id: "refunded", label: `Refunded (${refunds.filter((r) => r.status === "refunded").length})` },
              { id: "declined", label: `Declined (${refunds.filter((r) => r.status === "declined").length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === tab.id
                    ? "bg-[#0F172A] text-white"
                    : "bg-[#F8FAFC] text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {toastMsg && (
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Refunds Table matching refunds.html */}
        <div className="bg-white rounded-3xl border border-[#EDE8E1] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#F1EFEA] text-[11px] font-extrabold uppercase text-[#94A3B8] tracking-wider bg-[#FAFAFA]">
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Event</th>
                  <th className="py-3 px-4">Refund Amount</th>
                  <th className="py-3 px-4">Reason</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1EFEA] text-xs">
                {filteredRefunds.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-xs text-[#64748B]">
                      No refund requests match the selected filter.
                    </td>
                  </tr>
                ) : (
                  filteredRefunds.map((ref) => (
                  <tr key={ref.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-3 px-4 font-mono text-xs text-[#64748B]">
                      {ref.orderId}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#0F172A]">
                      {ref.customer}
                    </td>
                    <td className="py-3 px-4 text-[#475569]">
                      {ref.event}
                    </td>
                    <td className="py-3 px-4 font-extrabold text-[#FF4E7A]">
                      {ref.amount}
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">
                      {ref.reason}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {ref.status === "pending" ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmRefund(ref)}
                            className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200 font-bold text-xs transition-colors cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRefund(ref.id, false)}
                            className="px-3 py-1 rounded-full bg-white text-[#64748B] hover:text-rose-600 hover:border-rose-200 border border-[#EDE8E1] font-bold text-xs transition-colors cursor-pointer"
                          >
                            Decline
                          </button>
                        </div>
                      ) : ref.status === "refunded" ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-neutral-100 text-neutral-600">
                          Refunded
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-600">
                          Declined
                        </span>
                      )}
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {confirmRefund && (
        <div className="fixed inset-0 z-[230] flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-2xl max-w-sm w-full p-5 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#0f172a]">
                  Confirm Refund of {confirmRefund.amount}?
                </h3>
                <p className="text-xs text-[#64748b] mt-1 leading-relaxed">
                  This will immediately refund <strong className="text-[#0f172a]">{confirmRefund.customer}</strong> ({confirmRefund.orderId}) for <em>{confirmRefund.event}</em>.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmRefund(null)}
                className="h-9 px-4 rounded-xl border border-[#e2e8f0] bg-white hover:bg-slate-50 text-xs font-bold text-[#475569] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleRefund(confirmRefund.id, true)}
                className="h-9 px-4 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold cursor-pointer"
              >
                Issue Refund
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrganizerRefundsPage;

