import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  Shield,
  Settings,
  LogOut,
  ScrollText,
} from "lucide-react";

export function AdminHeader({
  title = "Admin Overview",
  onOpenMobileSidebar,
  searchQuery,
  onSearchChange,
  searchPlaceholder = "Search platform...",
}) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 z-40 h-16 flex items-center justify-between border-b border-[#e2e8f0] bg-white/90 backdrop-blur-md px-4 sm:px-6 xl:w-[calc(100%-256px)] w-full select-none transition-all">
      {/* Left: Mobile Trigger + Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="xl:hidden p-2 rounded-lg bg-slate-50 border border-[#e2e8f0] text-[#475569] hover:bg-slate-100 cursor-pointer"
          aria-label="Open admin sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Link to="/admin" className="xl:hidden flex items-center gap-2">
          <img
            src="/images/Logos/navbar%20logo.png"
            alt="Passqo"
            className="h-6 w-auto object-contain"
          />
          <span className="px-1.5 py-0.5 rounded bg-[#00C896] text-white text-[9px] font-bold uppercase">
            Admin
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-2.5 min-w-0">
          <h2 className="text-[#0f172a] text-lg font-bold tracking-tight truncate">
            {title}
          </h2>
          <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            All Systems Operational
          </span>
        </div>
      </div>

      {/* Right: Global Search, Alerts, Profile */}
      <div className="flex items-center gap-2.5">
        {onSearchChange && (
          <div className="relative hidden md:block w-56 lg:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="text"
              value={searchQuery || ""}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full h-9 pl-9 pr-3.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-xs sm:text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#00C896]/25 focus:border-[#00C896] transition-all"
            />
          </div>
        )}

        {/* Admin Alerts Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              setIsUserMenuOpen(false);
            }}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center text-[#64748b] hover:bg-slate-100 hover:text-[#0f172a] transition-colors cursor-pointer"
            title="Admin Alerts"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#00C896] ring-2 ring-white" />
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl border border-[#e2e8f0] shadow-xl p-3.5 z-50 space-y-2.5">
              <div className="flex items-center justify-between pb-2 border-b border-[#e2e8f0]">
                <span className="font-bold text-xs text-[#0f172a]">Platform Alerts</span>
                <Link
                  to="/admin/disputes"
                  onClick={() => setIsNotifOpen(false)}
                  className="text-[11px] font-semibold text-[#008A52] hover:underline"
                >
                  View Queue
                </Link>
              </div>
              <div className="space-y-2 text-xs">
                <Link
                  to="/admin/verifications"
                  onClick={() => setIsNotifOpen(false)}
                  className="block p-2.5 rounded-xl bg-amber-50/70 border border-amber-100 hover:bg-amber-50 transition-colors"
                >
                  <p className="font-semibold text-[#0f172a]">3 new Organiser KYC requests</p>
                  <p className="text-[11px] text-[#64748b] mt-0.5">Suncoast Live & 2 others awaiting review</p>
                </Link>
                <Link
                  to="/admin/disputes"
                  onClick={() => setIsNotifOpen(false)}
                  className="block p-2.5 rounded-xl bg-rose-50/70 border border-rose-100 hover:bg-rose-50 transition-colors"
                >
                  <p className="font-semibold text-[#0f172a]">High-severity chargeback alert</p>
                  <p className="text-[11px] text-[#64748b] mt-0.5">Order #PQ-98395 · ₹8,000 on hold</p>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Admin Profile Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsUserMenuOpen(!isUserMenuOpen);
              setIsNotifOpen(false);
            }}
            className="flex items-center gap-2 p-1 pr-2 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#00C896] text-white flex items-center justify-center text-xs font-bold shadow-2xs">
              MP
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <div className="text-xs font-bold text-[#0f172a]">Manohar</div>
              <div className="text-[10px] text-[#64748b] font-medium">Super Admin</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#64748b]" />
          </button>

          {isUserMenuOpen && (
            <div className="absolute right-0 top-12 w-48 bg-white rounded-2xl border border-[#e2e8f0] shadow-xl p-1.5 z-50 space-y-1">
              <div className="px-3 py-2 border-b border-[#f1f5f9]">
                <p className="text-xs font-bold text-[#0f172a]">Manohar Prasad</p>
                <p className="text-[10px] text-[#64748b]">manohar@passqo.com</p>
              </div>
              <Link
                to="/admin/audit-logs"
                onClick={() => setIsUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#0f172a] hover:bg-slate-50"
              >
                <ScrollText className="w-3.5 h-3.5 text-[#64748b]" />
                <span>Audit Logs</span>
              </Link>
              <Link
                to="/admin/settings"
                onClick={() => setIsUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#0f172a] hover:bg-slate-50"
              >
                <Settings className="w-3.5 h-3.5 text-[#64748b]" />
                <span>Platform Settings</span>
              </Link>
              <Link
                to="/organizer"
                onClick={() => setIsUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#0f172a] hover:bg-slate-50"
              >
                <Shield className="w-3.5 h-3.5 text-[#64748b]" />
                <span>Organizer View</span>
              </Link>
              <div className="border-t border-[#f1f5f9] my-1" />
              <Link
                to="/"
                onClick={() => setIsUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Exit Admin</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
