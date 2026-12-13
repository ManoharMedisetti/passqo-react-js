import { useState, useMemo } from "react";
import { getUser } from "@/lib/auth/storage";
import { CheckCircle2, Search } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

export function OrganizerRefundsPage() {
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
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
    setTimeout(() => setToastMsg(""), 2500);
  };

  const counts = useMemo(
    () => ({
      all: refunds.length,
      pending: refunds.filter((r) => r.status === "pending").length,
      completed: refunds.filter((r) => r.status !== "pending").length,
    }),
    [refunds]
  );

  const filteredRefunds = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return refunds.filter((r) => {
      const match =
        !q ||
        r.orderId.toLowerCase().includes(q) ||
        r.customer.toLowerCase().includes(q) ||
        r.event.toLowerCase().includes(q);
      if (!match) return false;
      if (activeTab === "pending") return r.status === "pending";
      if (activeTab === "completed") return r.status !== "pending";
      return true;
    });
  }, [refunds, activeTab, searchQuery]);

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="refunds"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Refunds"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-12 space-y-6">
        {/* Action Header */}
        <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
              Refunds &amp; Cancellations
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
              Process ticket cancellations and manage chargeback dispute protection
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: `All (${counts.all})` },
              { id: "pending", label: `Pending (${counts.pending})` },
              { id: "completed", label: `Completed (${counts.completed})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#0f172a] text-white"
                    : "bg-[#f8fafc] text-[#64748b] border border-[#e2e8f0] hover:text-[#0f172a]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Search */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3.5 shadow-xs">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order ID, customer, or event..."
              className="w-full h-9 pl-9 pr-3.5 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#00C896]"
            />
          </div>
        </div>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Refunds Table */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#f1f5f9] text-[11px] font-extrabold uppercase text-[#94a3b8] tracking-wider bg-[#f8fafc]">
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Event</th>
                  <th className="py-3 px-4">Refund Amount</th>
                  <th className="py-3 px-4">Reason</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-xs">
                {filteredRefunds.map((ref) => (
                  <tr
                    key={ref.id}
                    className="hover:bg-[#f8fafc] transition-colors"
                  >
                    <td className="py-3 px-4 font-mono text-xs text-[#64748b]">
                      {ref.orderId}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#0f172a]">
                      {ref.customer}
                    </td>
                    <td className="py-3 px-4 text-[#475569]">{ref.event}</td>
                    <td className="py-3 px-4 font-extrabold text-[#0f172a]">
                      {ref.amount}
                    </td>
                    <td className="py-3 px-4 text-[#64748b]">{ref.reason}</td>
                    <td className="py-3 px-4 text-right">
                      {ref.status === "pending" ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleRefund(ref.id, true)}
                            className="px-3 py-1.5 rounded-lg bg-[#00C896]/10 text-[#008A66] hover:bg-[#00C896] hover:text-white font-bold text-xs transition-colors cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRefund(ref.id, false)}
                            className="px-3 py-1.5 rounded-lg bg-white text-[#64748b] hover:text-rose-600 hover:border-rose-200 border border-[#e2e8f0] font-bold text-xs transition-colors cursor-pointer"
                          >
                            Decline
                          </button>
                        </div>
                      ) : ref.status === "refunded" ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Refunded
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-600 border border-rose-200">
                          Declined
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrganizerRefundsPage;
