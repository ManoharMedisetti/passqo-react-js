import { useState } from "react";
import { Save } from "lucide-react";
import { AdminLayout } from "../components/AdminLayout";
import { AdminPageHeader } from "../components/AdminUi";

export function AdminSettingsPage() {
  const [platformFee, setPlatformFee] = useState("10.0");
  const [gstRate, setGstRate] = useState("18.0");
  const [minPayout, setMinPayout] = useState("1000");
  const [autoApproveVerified, setAutoApproveVerified] = useState(true);
  const [requireKycForPayout, setRequireKycForPayout] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [toast, setToast] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    setToast("Platform configuration saved and propagated.");
    setTimeout(() => setToast(""), 2800);
  };

  return (
    <AdminLayout
      activeId="settings"
      title="Platform Settings"
      toastMessage={toast}
    >
      <AdminPageHeader
        title="Platform Fees, Compliance & Feature Flags"
        subtitle="Configure global commission rates, KYC enforcement, and operational safety switches."
      />

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Rules */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-xs space-y-5">
          <div>
            <h3 className="text-base font-bold text-[#0f172a]">Commission & Tax Rules</h3>
            <p className="text-xs text-[#64748b]">Applied to all new ticket checkouts platform-wide</p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-[#0f172a]">Standard Platform Fee (%)</label>
              <input
                type="number"
                step="0.1"
                value={platformFee}
                onChange={(e) => setPlatformFee(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-sm font-semibold text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#FF4E7A]/20 focus:border-[#FF4E7A]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#0f172a]">GST / Tax Rate on Platform Fee (%)</label>
              <input
                type="number"
                step="0.1"
                value={gstRate}
                onChange={(e) => setGstRate(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-sm font-semibold text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#FF4E7A]/20 focus:border-[#FF4E7A]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#0f172a]">Minimum Payout Threshold (₹)</label>
              <input
                type="number"
                value={minPayout}
                onChange={(e) => setMinPayout(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-sm font-semibold text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#FF4E7A]/20 focus:border-[#FF4E7A]"
              />
            </div>
          </div>
        </div>

        {/* Governance Toggles */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-bold text-[#0f172a]">Trust, KYC & Safety</h3>
              <p className="text-xs text-[#64748b]">Automated moderation & payout guardrails</p>
            </div>

            <label className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-[#e2e8f0] cursor-pointer hover:bg-slate-50">
              <div>
                <p className="text-xs font-bold text-[#0f172a]">Auto-publish Verified Organiser Events</p>
                <p className="text-[11px] text-[#64748b] mt-0.5">
                  Skip manual listing review for organisers with trust score ≥ 90.
                </p>
              </div>
              <input
                type="checkbox"
                checked={autoApproveVerified}
                onChange={(e) => setAutoApproveVerified(e.target.checked)}
                className="mt-1 accent-[#FF4E7A] w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-[#e2e8f0] cursor-pointer hover:bg-slate-50">
              <div>
                <p className="text-xs font-bold text-[#0f172a]">Enforce KYC Before First Payout</p>
                <p className="text-[11px] text-[#64748b] mt-0.5">
                  Hold settlement batches until PAN/GSTIN and bank account are verified.
                </p>
              </div>
              <input
                type="checkbox"
                checked={requireKycForPayout}
                onChange={(e) => setRequireKycForPayout(e.target.checked)}
                className="mt-1 accent-[#FF4E7A] w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-rose-200 bg-rose-50/40 cursor-pointer">
              <div>
                <p className="text-xs font-bold text-rose-700">Platform Maintenance Mode</p>
                <p className="text-[11px] text-rose-600/80 mt-0.5">
                  Temporarily pause new checkouts while keeping ticket QR wallets online.
                </p>
              </div>
              <input
                type="checkbox"
                checked={maintenanceMode}
                onChange={(e) => setMaintenanceMode(e.target.checked)}
                className="mt-1 accent-rose-600 w-4 h-4 cursor-pointer"
              />
            </label>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#FF4E7A] hover:bg-[#E11D48] text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Platform Settings</span>
            </button>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}

export default AdminSettingsPage;
