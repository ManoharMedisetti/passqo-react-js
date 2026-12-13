import { useState, useMemo } from "react";
import { getUser } from "@/lib/auth/storage";
import { Plus, Tag, Check, Copy, CheckCircle2, X, Search } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

export function OrganizerCouponsPage() {
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [copiedCode, setCopiedCode] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // New Coupon form
  const [codeName, setCodeName] = useState("");
  const [discountVal, setDiscountVal] = useState("20");
  const [discountType, setDiscountType] = useState("%");
  const [appliesTo, setAppliesTo] = useState("All Active Events");
  const [maxUsage, setMaxUsage] = useState("100");

  const [coupons, setCoupons] = useState([
    {
      id: "cp-1",
      code: "SUMMER20",
      value: "20% OFF",
      appliesTo: "All Active Events",
      used: 14,
      limit: 50,
      status: "Active",
    },
    {
      id: "cp-2",
      code: "VIPGUEST50",
      value: "50% OFF",
      appliesTo: "VIP Fan Pit",
      used: 2,
      limit: 10,
      status: "Active",
    },
    {
      id: "cp-3",
      code: "EARLYBIRD10",
      value: "€10.00 FLAT",
      appliesTo: "guopi (Copy)",
      used: 25,
      limit: 25,
      status: "Expired",
    },
  ]);

  const handleCopy = (code) => {
    navigator.clipboard?.writeText?.(window.location.origin + `?promo=${code}`);
    setCopiedCode(code);
    setToastMsg(`Promo link for "${code}" copied to clipboard!`);
    setTimeout(() => {
      setCopiedCode(null);
      setToastMsg("");
    }, 2500);
  };

  const handleArchive = (id) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Archived" } : c))
    );
    setToastMsg("Coupon archived.");
    setTimeout(() => setToastMsg(""), 2000);
  };

  const handleCreateCoupon = (e) => {
    e.preventDefault();
    if (!codeName.trim()) return;

    const newCp = {
      id: "cp-" + Date.now(),
      code: codeName.trim().toUpperCase(),
      value: discountType === "%" ? `${discountVal}% OFF` : `€${discountVal} FLAT`,
      appliesTo,
      used: 0,
      limit: parseInt(maxUsage, 10) || 50,
      status: "Active",
    };

    setCoupons((prev) => [newCp, ...prev]);
    setIsCreateOpen(false);
    setCodeName("");
    setToastMsg(`Coupon "${newCp.code}" created successfully!`);
    setTimeout(() => setToastMsg(""), 2500);
  };

  const filteredCoupons = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return coupons.filter((c) => {
      const match =
        !q ||
        c.code.toLowerCase().includes(q) ||
        c.appliesTo.toLowerCase().includes(q);
      if (!match) return false;
      if (activeTab === "active") return c.status === "Active";
      if (activeTab === "inactive") return c.status !== "Active";
      return true;
    });
  }, [coupons, activeTab, searchQuery]);

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="coupons"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Coupons"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-12 space-y-6">
        {/* Action Header */}
        <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
              Coupons &amp; Discounts
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
              Create promotional discount codes to incentivize ticket checkout
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="h-10 px-5 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Create Promo Code</span>
          </button>
        </section>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3.5 sm:p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search promo code or event..."
              className="w-full h-9 pl-9 pr-3.5 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#00C896]"
            />
          </div>
          <div className="flex items-center gap-1.5">
            {[
              { id: "all", label: `All (${coupons.length})` },
              {
                id: "active",
                label: `Active (${coupons.filter((c) => c.status === "Active").length})`,
              },
              {
                id: "inactive",
                label: `Expired / Archived (${coupons.filter((c) => c.status !== "Active").length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#0f172a] text-white"
                    : "text-[#64748b] hover:text-[#0f172a] hover:bg-[#f8fafc]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Coupons Table */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#f1f5f9] text-[11px] font-extrabold uppercase text-[#94a3b8] tracking-wider bg-[#f8fafc]">
                  <th className="py-3 px-4">Promo Code</th>
                  <th className="py-3 px-4">Discount Value</th>
                  <th className="py-3 px-4">Applies To</th>
                  <th className="py-3 px-4">Redemptions</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-xs">
                {filteredCoupons.map((cp) => (
                  <tr
                    key={cp.id}
                    className="hover:bg-[#f8fafc] transition-colors"
                  >
                    <td className="py-3 px-4">
                      <span
                        className={`font-mono font-bold px-2.5 py-1 rounded-lg border text-xs tracking-wider inline-flex items-center gap-1.5 ${
                          cp.status === "Active"
                            ? "bg-[#00C896]/10 text-[#008A66] border-[#00C896]/30"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        <Tag className="w-3 h-3" />
                        {cp.code}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-[#0f172a]">
                      {cp.value}
                    </td>
                    <td className="py-3 px-4 text-[#475569]">{cp.appliesTo}</td>
                    <td className="py-3 px-4 text-[#64748b]">
                      <span className="font-semibold text-[#0f172a]">
                        {cp.used}
                      </span>{" "}
                      / {cp.limit} used
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                          cp.status === "Active"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        {cp.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(cp.code)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-[#e2e8f0] hover:border-[#0f172a] text-xs font-bold text-[#0f172a] flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {copiedCode === cp.code ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-600">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#64748b]" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>
                        {cp.status === "Active" && (
                          <button
                            type="button"
                            onClick={() => handleArchive(cp.id)}
                            className="px-3 py-1.5 rounded-lg hover:bg-slate-100 text-xs font-semibold text-[#64748b] transition-colors cursor-pointer"
                          >
                            Archive
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Create Coupon Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setIsCreateOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#f1f5f9]">
              <h3 className="font-display font-extrabold text-base text-[#0f172a]">
                Create New Coupon Code
              </h3>
              <button
                type="button"
                onClick={() => setIsCreateOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#64748b] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="space-y-3.5 pt-1">
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  Promo Code Name *
                </label>
                <input
                  type="text"
                  required
                  value={codeName}
                  onChange={(e) => setCodeName(e.target.value)}
                  placeholder="e.g. FEST2026"
                  className="w-full h-10 px-3 rounded-xl border border-[#e2e8f0] text-sm font-mono uppercase text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">
                    Discount Amount
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={discountVal}
                    onChange={(e) => setDiscountVal(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[#e2e8f0] text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">
                    Type
                  </label>
                  <select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[#e2e8f0] text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#00C896]"
                  >
                    <option value="%">% Percentage OFF</option>
                    <option value="€">€ Flat Discount</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">
                    Applies To
                  </label>
                  <select
                    value={appliesTo}
                    onChange={(e) => setAppliesTo(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[#e2e8f0] text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#00C896]"
                  >
                    <option value="All Active Events">All Active Events</option>
                    <option value="Suncoast Electronic Beat 2026">
                      Suncoast Electronic Beat
                    </option>
                    <option value="VIP Fan Pit">VIP Fan Pit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">
                    Max Redemptions
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={maxUsage}
                    onChange={(e) => setMaxUsage(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[#e2e8f0] text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#f1f5f9]">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="h-9 px-4 rounded-xl border border-[#e2e8f0] text-xs font-bold text-[#64748b] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold cursor-pointer"
                >
                  Create Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrganizerCouponsPage;
