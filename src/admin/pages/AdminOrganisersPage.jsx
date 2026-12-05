import { useState } from "react";
import { ShieldCheck, Ban, RotateCcw } from "lucide-react";
import { AdminLayout } from "../components/AdminLayout";
import { AdminPageHeader, AdminFilterTabs, AdminStatusBadge } from "../components/AdminUi";
import { INITIAL_ORGANISERS } from "../data/adminMockData";

export function AdminOrganisersPage() {
  const [organisers, setOrganisers] = useState(INITIAL_ORGANISERS);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const filtered = organisers.filter((o) => {
    const matchesTab =
      filter === "all" ||
      (filter === "verified" && o.verified) ||
      (filter === "suspended" && o.status === "suspended");
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      o.name.toLowerCase().includes(q) ||
      o.owner.toLowerCase().includes(q) ||
      o.city.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const toggleStatus = (id) => {
    setOrganisers((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const nextStatus = o.status === "active" ? "suspended" : "active";
        showToast(
          nextStatus === "suspended"
            ? `${o.name} suspended and payouts frozen.`
            : `${o.name} reinstated.`
        );
        return {
          ...o,
          status: nextStatus,
          payoutStatus: nextStatus === "suspended" ? "Frozen" : "Active",
        };
      })
    );
  };

  return (
    <AdminLayout
      activeId="organisers"
      title="Organisers Directory"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Search organiser, owner, city..."
      toastMessage={toast}
    >
      <AdminPageHeader
        title="Platform Organisers"
        subtitle="Monitor organiser trust scores, verified KYC badges, gross sales, and payout standing."
        actions={
          <AdminFilterTabs
            activeId={filter}
            onChange={setFilter}
            tabs={[
              { id: "all", label: "All", count: organisers.length },
              {
                id: "verified",
                label: "Verified",
                count: organisers.filter((o) => o.verified).length,
              },
              {
                id: "suspended",
                label: "Suspended",
                count: organisers.filter((o) => o.status === "suspended").length,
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
                <th className="py-3.5 px-5">Organiser</th>
                <th className="py-3.5 px-5">Events</th>
                <th className="py-3.5 px-5">Gross Sales</th>
                <th className="py-3.5 px-5">Trust Score</th>
                <th className="py-3.5 px-5">Payouts</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {filtered.map((org) => (
                <tr key={org.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[#0f172a] text-sm">{org.name}</span>
                      {org.verified && <ShieldCheck className="w-4 h-4 text-[#00C896]" />}
                    </div>
                    <p className="text-[11px] text-[#64748b]">
                      {org.owner} · {org.city}
                    </p>
                  </td>
                  <td className="py-4 px-5 font-mono font-semibold text-[#0f172a]">
                    {org.eventsCount}
                  </td>
                  <td className="py-4 px-5 font-bold text-[#0f172a]">{org.grossSales}</td>
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            org.trustScore >= 85
                              ? "bg-emerald-500"
                              : org.trustScore >= 70
                              ? "bg-amber-500"
                              : "bg-rose-500"
                          }`}
                          style={{ width: `${org.trustScore}%` }}
                        />
                      </div>
                      <span className="font-mono font-semibold text-[#0f172a]">
                        {org.trustScore}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-[#475569] font-medium">{org.payoutStatus}</td>
                  <td className="py-4 px-5">
                    <AdminStatusBadge status={org.status} />
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleStatus(org.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer border transition-colors ${
                        org.status === "active"
                          ? "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200"
                          : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {org.status === "active" ? (
                        <>
                          <Ban className="w-3.5 h-3.5" />
                          <span>Suspend</span>
                        </>
                      ) : (
                        <>
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reinstate</span>
                        </>
                      )}
                    </button>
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

export default AdminOrganisersPage;
