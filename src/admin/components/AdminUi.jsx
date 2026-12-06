import { AnimatePresence, motion } from "framer-motion";
import { X, TrendingUp, AlertCircle } from "lucide-react";

const ACCENT_MAP = {
  pink: "bg-[#FF4E7A] text-white",
  emerald: "bg-[#00C896] text-white",
  blue: "bg-blue-600 text-white",
  amber: "bg-[#FFB020] text-white",
  slate: "bg-[#0F172A] text-white",
};

export function AdminStatCard({
  icon: Icon,
  label,
  value,
  change,
  trend = "up",
  subtext,
  accent = "pink",
  onClick,
}) {
  const trendBadge =
    trend === "up"
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : trend === "warn"
      ? "text-amber-700 bg-amber-50 border-amber-200"
      : "text-blue-700 bg-blue-50 border-blue-200";

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-xs flex flex-col justify-between transition-all ${
        onClick ? "cursor-pointer hover:border-[#00C896]/60 hover:shadow-md" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 shadow-2xs ${
            ACCENT_MAP[accent] || ACCENT_MAP.pink
          }`}
        >
          {Icon && <Icon className="w-5 h-5 stroke-[2.2]" />}
        </div>

        <div className="text-right min-w-0">
          <div className="text-2xl font-bold text-[#0f172a] tracking-tight truncate">
            {value}
          </div>
          {change && (
            <span
              className={`mt-1 inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${trendBadge}`}
            >
              {trend === "up" && <TrendingUp className="w-3 h-3" />}
              {trend === "warn" && <AlertCircle className="w-3 h-3" />}
              {change}
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#f1f5f9] flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#0f172a]">{label}</span>
        {subtext && <span className="text-[11px] text-[#64748b] truncate">{subtext}</span>}
      </div>
    </div>
  );
}

const STATUS_STYLES = {
  published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  settled: "bg-emerald-50 text-emerald-700 border-emerald-200",
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",

  pending: "bg-amber-50 text-amber-700 border-amber-200",
  pending_review: "bg-amber-50 text-amber-700 border-amber-200",
  processing: "bg-blue-50 text-blue-700 border-blue-200",
  open: "bg-amber-50 text-amber-700 border-amber-200",
  on_hold: "bg-amber-50 text-amber-700 border-amber-200",

  flagged: "bg-rose-50 text-rose-700 border-rose-200",
  rejected: "bg-rose-50 text-rose-700 border-rose-200",
  suspended: "bg-rose-50 text-rose-700 border-rose-200",
  declined: "bg-rose-50 text-rose-700 border-rose-200",
  high: "bg-rose-50 text-rose-700 border-rose-200",
  medium: "bg-amber-50 text-amber-700 border-amber-200",
  low: "bg-slate-100 text-slate-600 border-slate-200",
};

const STATUS_LABELS = {
  pending_review: "Pending Review",
  on_hold: "On Hold",
};

export function AdminStatusBadge({ status, label }) {
  const key = String(status || "").toLowerCase();
  const style = STATUS_STYLES[key] || "bg-slate-100 text-slate-700 border-slate-200";
  const text = label || STATUS_LABELS[key] || key.replace(/_/g, " ");

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border capitalize whitespace-nowrap ${style}`}
    >
      {text}
    </span>
  );
}

export function AdminFilterTabs({ tabs, activeId, onChange }) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1.5 bg-[#f1f5f9] p-1 rounded-xl border border-[#e2e8f0]">
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              isActive
                ? "bg-white text-[#0f172a] shadow-2xs"
                : "text-[#64748b] hover:text-[#0f172a]"
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === "number" && (
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  isActive ? "bg-[#00C896]/15 text-[#008A52]" : "bg-black/5 text-[#64748b]"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function AdminPageHeader({ title, subtitle, actions }) {
  return (
    <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
          {title}
        </h1>
        {subtitle && <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </section>
  );
}

export function AdminSlideOver({ isOpen, onClose, title, subtitle, children, footer }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="relative z-10 w-full max-w-lg bg-white h-full shadow-2xl border-l border-[#e2e8f0] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-display font-bold text-lg text-[#0f172a] truncate">{title}</h3>
                {subtitle && <p className="text-xs text-[#64748b] truncate">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#64748b] cursor-pointer"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">{children}</div>

            {footer && (
              <div className="px-6 py-4 border-t border-[#e2e8f0] bg-[#f8fafc] flex items-center justify-end gap-2.5">
                {footer}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
