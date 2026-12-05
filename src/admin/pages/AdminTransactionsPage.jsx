import { useState } from "react";
import { Download } from "lucide-react";
import { AdminLayout } from "../components/AdminLayout";
import { AdminPageHeader, AdminFilterTabs, AdminStatusBadge } from "../components/AdminUi";
import { INITIAL_TRANSACTIONS } from "../data/adminMockData";

export function AdminTransactionsPage() {
  const [typeFilter, setTypeFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");

  const filtered = INITIAL_TRANSACTIONS.filter((t) => {
    const matchesTab = typeFilter === "all" || t.type === typeFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      t.id.toLowerCase().includes(q) ||
      t.party.toLowerCase().includes(q) ||
      t.event.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const handleExportCsv = () => {
    const headers = ["ID", "Type", "Party", "Event", "Gross", "PlatformFee", "Net", "Method", "Date", "Status"];
    const rows = filtered.map((t) =>
      [t.id, t.type, t.party, t.event, t.gross, t.platformFee, t.net, t.method, t.date, t.status]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "passqo-admin-ledger.csv";
    link.click();
    URL.revokeObjectURL(url);
    setToast("Exported filtered ledger to passqo-admin-ledger.csv");
    setTimeout(() => setToast(""), 2600);
  };

  return (
    <AdminLayout
      activeId="transactions"
      title="Transactions & Payouts"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Search ID, party, event..."
      toastMessage={toast}
    >
      <AdminPageHeader
        title="Financial Ledger & Organiser Payouts"
        subtitle="Audit ticket orders, 10% platform fee deductions, and bank settlement batches."
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <AdminFilterTabs
              activeId={typeFilter}
              onChange={setTypeFilter}
              tabs={[
                { id: "all", label: "All", count: INITIAL_TRANSACTIONS.length },
                {
                  id: "order",
                  label: "Ticket Orders",
                  count: INITIAL_TRANSACTIONS.filter((t) => t.type === "order").length,
                },
                {
                  id: "payout",
                  label: "Payouts",
                  count: INITIAL_TRANSACTIONS.filter((t) => t.type === "payout").length,
                },
              ]}
            />
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-3.5 py-2 rounded-xl bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        }
      />

      <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#f1f5f9] text-[11px] font-bold uppercase text-[#94a3b8] tracking-wider bg-[#fafafa]">
                <th className="py-3.5 px-5">Reference</th>
                <th className="py-3.5 px-5">Type</th>
                <th className="py-3.5 px-5">Party</th>
                <th className="py-3.5 px-5">Event / Batch</th>
                <th className="py-3.5 px-5">Gross</th>
                <th className="py-3.5 px-5">Platform Fee</th>
                <th className="py-3.5 px-5">Net</th>
                <th className="py-3.5 px-5">Method</th>
                <th className="py-3.5 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {filtered.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-5 font-mono font-semibold text-[#0f172a]">{txn.id}</td>
                  <td className="py-4 px-5 uppercase text-[10px] font-bold text-[#64748b]">
                    {txn.type}
                  </td>
                  <td className="py-4 px-5 font-semibold text-[#0f172a]">{txn.party}</td>
                  <td className="py-4 px-5 text-[#475569]">
                    <p>{txn.event}</p>
                    <p className="text-[10px] text-[#94a3b8]">{txn.date}</p>
                  </td>
                  <td className="py-4 px-5 font-bold text-[#0f172a]">{txn.gross}</td>
                  <td className="py-4 px-5 font-semibold text-emerald-600">{txn.platformFee}</td>
                  <td className="py-4 px-5 font-semibold text-[#0f172a]">{txn.net}</td>
                  <td className="py-4 px-5 text-[#64748b] font-mono text-[11px]">{txn.method}</td>
                  <td className="py-4 px-5">
                    <AdminStatusBadge status={txn.status} />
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

export default AdminTransactionsPage;
