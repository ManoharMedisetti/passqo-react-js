import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  ShieldCheck,
  CalendarRange,
  Building2,
  Users,
  Wallet,
  AlertTriangle,
  ScrollText,
  Settings,
  ArrowLeft,
  X,
} from "lucide-react";

export const ADMIN_NAV_GROUPS = [
  {
    heading: "Platform",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard, path: "/admin" },
      { id: "verifications", label: "Verifications", icon: ShieldCheck, path: "/admin/verifications", badge: "3" },
      { id: "events", label: "Events", icon: CalendarRange, path: "/admin/events", badge: "2" },
    ],
  },
  {
    heading: "Directory & Finance",
    items: [
      { id: "organisers", label: "Organisers", icon: Building2, path: "/admin/organisers" },
      { id: "users", label: "Users", icon: Users, path: "/admin/users" },
      { id: "transactions", label: "Transactions", icon: Wallet, path: "/admin/transactions" },
    ],
  },
  {
    heading: "Governance",
    items: [
      { id: "disputes", label: "Disputes & Risk", icon: AlertTriangle, path: "/admin/disputes", badge: "2" },
      { id: "audit-logs", label: "Audit Logs", icon: ScrollText, path: "/admin/audit-logs" },
      { id: "settings", label: "Platform Settings", icon: Settings, path: "/admin/settings" },
    ],
  },
];

export function AdminSidebar({
  activeId = "overview",
  isMobileOpen = false,
  onCloseMobile,
}) {
  const navigate = useNavigate();

  const handleNavClick = (path) => {
    navigate(path);
    if (onCloseMobile) onCloseMobile();
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#e2e8f0] select-none justify-between">
      <div>
        {/* Brand Header */}
        <div className="border-b border-[#e2e8f0] px-5 py-3 flex items-center justify-between bg-white h-16">
          <Link to="/admin" className="flex items-center gap-2.5 group">
            <img
              src="/images/Logos/navbar%20logo.png"
              alt="Passqo"
              className="h-7 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <span className="px-2 py-0.5 rounded-md bg-[#00C896] text-white text-[10px] font-bold tracking-wider uppercase shadow-2xs">
              Admin
            </span>
          </Link>

          {isMobileOpen && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="xl:hidden p-1.5 rounded-lg hover:bg-slate-100 text-[#64748b] cursor-pointer"
              aria-label="Close Sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <nav className="p-3 space-y-5 overflow-y-auto">
          {ADMIN_NAV_GROUPS.map((group) => (
            <div key={group.heading}>
              <h5 className="text-[#94a3b8] mb-1.5 px-3 text-[10px] font-bold tracking-wider uppercase">
                {group.heading}
              </h5>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeId === item.id;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.path)}
                        className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-150 cursor-pointer text-left ${
                          isActive
                            ? "bg-[#F0FDF9] text-[#008A52] font-semibold border border-[#00C896]/25"
                            : "text-[#475569] hover:bg-slate-50 hover:text-[#0f172a]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-4 h-4 flex-shrink-0 ${
                              isActive
                                ? "text-[#00C896] stroke-[2.2]"
                                : "text-[#64748b] stroke-[1.8]"
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>

                        {item.badge && (
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                              isActive
                                ? "bg-[#00C896] text-white"
                                : "bg-slate-100 text-[#475569]"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Links */}
      <div className="p-3 border-t border-[#e2e8f0] bg-white space-y-1">
        <Link
          to="/organizer"
          className="flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-semibold text-[#475569] hover:text-[#0f172a] hover:bg-slate-50 transition-colors"
        >
          <span>Organizer Console</span>
          <span className="text-[10px] font-mono text-[#94a3b8]">↗</span>
        </Link>
        <Link
          to="/"
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] font-medium text-[#64748b] hover:text-[#0f172a] hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Passqo</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden xl:flex fixed top-0 left-0 z-50 h-screen w-64 flex-col border-r border-[#e2e8f0] bg-white">
        {navContent}
      </aside>

      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={onCloseMobile}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "spring",
                damping: 30,
                stiffness: 340,
                mass: 0.8,
              }}
              className="fixed inset-y-0 left-0 w-64 max-w-[85vw] z-50 will-change-transform"
            >
              {navContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default AdminSidebar;
