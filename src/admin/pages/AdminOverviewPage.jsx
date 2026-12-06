import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  IndianRupee,
  Percent,
  CalendarRange,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { AdminLayout } from "../components/AdminLayout";
import { AdminStatCard, AdminStatusBadge } from "../components/AdminUi";
import {
  ADMIN_PLATFORM_METRICS,
  PLATFORM_REVENUE_SERIES,
  CATEGORY_SHARE_DATA,
  INITIAL_VERIFICATION_REQUESTS,
  INITIAL_TRANSACTIONS,
  INITIAL_DISPUTES,
} from "../data/adminMockData";

const METRIC_ICONS = {
  gmv: IndianRupee,
  revenue: Percent,
  events: CalendarRange,
  kyc: ShieldAlert,
};

function RevenueTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const gmv = payload.find((p) => p.dataKey === "gmv")?.value || 0;
  const fee = payload.find((p) => p.dataKey === "fee")?.value || 0;
  return (
    <div className="bg-[#0f172a] text-white px-3.5 py-2.5 rounded-xl text-xs shadow-xl border border-white/10 space-y-1">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
      <div className="flex items-center justify-between gap-4">
        <span className="text-slate-300">GMV:</span>
        <span className="font-bold text-[#00C896]">₹{gmv.toLocaleString("en-IN")}</span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-slate-300">Platform Fee:</span>
        <span className="font-bold text-[#33D3AB]">₹{fee.toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
}

export function AdminOverviewPage() {
  const navigate = useNavigate();
  const [range, setRange] = useState("30D");
  const [searchQuery, setSearchQuery] = useState("");

  const chartData = PLATFORM_REVENUE_SERIES[range] || PLATFORM_REVENUE_SERIES["30D"];
  const pendingVerifications = INITIAL_VERIFICATION_REQUESTS.filter(
    (v) => v.status === "pending"
  );
  const openDisputes = INITIAL_DISPUTES.filter((d) => d.status === "open");

  const filteredTxns = INITIAL_TRANSACTIONS.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.id.toLowerCase().includes(q) ||
      t.party.toLowerCase().includes(q) ||
      t.event.toLowerCase().includes(q)
    );
  });

  return (
    <AdminLayout
      activeId="overview"
      title="Platform Overview"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Filter recent ledger..."
    >
      {/* Top Hero Strip */}
      <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#F0FDF9] border border-[#00C896]/25 text-[#008A52] text-[11px] font-bold mb-2">
            PassQo Control Plane
          </div>
          <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
            Good evening, Manohar
          </h1>
          <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
            {pendingVerifications.length} organiser KYC approvals and {openDisputes.length} risk alerts require attention today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate("/admin/verifications")}
            className="px-4 py-2 rounded-xl bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Review KYC Queue ({pendingVerifications.length})
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/events")}
            className="px-4 py-2 rounded-xl bg-[#00C896] hover:bg-[#00A87E] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Moderate Events
          </button>
        </div>
      </section>

      {/* KPI Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {ADMIN_PLATFORM_METRICS.map((m) => (
          <AdminStatCard
            key={m.id}
            icon={METRIC_ICONS[m.id]}
            label={m.label}
            value={m.value}
            change={m.change}
            trend={m.trend}
            subtext={m.subtext}
            accent={m.accent}
            onClick={() => {
              if (m.id === "kyc") navigate("/admin/verifications");
              else if (m.id === "events") navigate("/admin/events");
              else navigate("/admin/transactions");
            }}
          />
        ))}
      </section>

      {/* Analytics Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue & GMV Area Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-xs flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="text-base font-bold text-[#0f172a]">
                Platform GMV & Fee Revenue
              </h3>
              <p className="text-xs text-[#64748b] mt-0.5">
                Gross ticket sales vs 10% PassQo commission
              </p>
            </div>

            <div className="inline-flex items-center gap-1 bg-[#f1f5f9] p-1 rounded-xl border border-[#e2e8f0]">
              {["7D", "30D", "90D"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    range === r
                      ? "bg-white text-[#0f172a] shadow-2xs"
                      : "text-[#64748b] hover:text-[#0f172a]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gmvGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00C896" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#00C896" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="feeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F172A" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#0F172A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip content={<RevenueTooltip />} />
                <Area
                  type="monotone"
                  dataKey="gmv"
                  stroke="#00C896"
                  strokeWidth={2.5}
                  fill="url(#gmvGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="fee"
                  stroke="#0F172A"
                  strokeWidth={2}
                  fill="url(#feeGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Mix */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-[#0f172a]">Category Volume Mix</h3>
            <p className="text-xs text-[#64748b] mt-0.5">
              Share of active ticket inventory
            </p>

            <div className="mt-5 space-y-4">
              {CATEGORY_SHARE_DATA.map((cat) => (
                <div key={cat.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0f172a]">{cat.name}</span>
                    <span className="text-[#64748b] font-mono">
                      {cat.share}% · {cat.events} events
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#f1f5f9] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${cat.share}%`, backgroundColor: cat.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/events")}
            className="mt-6 w-full py-2.5 rounded-xl border border-[#e2e8f0] hover:bg-slate-50 text-xs font-semibold text-[#0f172a] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Explore All Events</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Bottom Operational Queues */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending KYC Queue */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0f172a]">
                Pending Organiser Verifications
              </h3>
              <p className="text-xs text-[#64748b]">
                KYC & payout onboarding queue
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/admin/verifications")}
              className="text-xs font-semibold text-[#008A52] hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>

          <div className="divide-y divide-[#f1f5f9]">
            {pendingVerifications.map((req) => (
              <div
                key={req.id}
                onClick={() => navigate("/admin/verifications")}
                className="py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/80 px-2 -mx-2 rounded-xl transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0f172a] truncate">
                    {req.organiserName}
                  </p>
                  <p className="text-xs text-[#64748b] truncate">
                    {req.contactName} · {req.city} · {req.submittedAt}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs font-mono font-semibold text-[#0f172a]">
                    {req.expectedMonthlyVolume}
                  </span>
                  <AdminStatusBadge status={req.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk & Disputes Snapshot */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0f172a]">
                Active Disputes & Risk Alerts
              </h3>
              <p className="text-xs text-[#64748b]">
                Refund escalations & automated trust flags
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/admin/disputes")}
              className="text-xs font-semibold text-[#008A52] hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>

          <div className="space-y-3">
            {openDisputes.map((d) => (
              <div
                key={d.id}
                onClick={() => navigate("/admin/disputes")}
                className="p-3.5 rounded-xl border border-[#e2e8f0] hover:border-[#00C896]/50 transition-colors cursor-pointer flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#0f172a]">{d.type}</span>
                      <span className="text-[11px] font-mono text-[#64748b]">{d.orderId}</span>
                    </div>
                    <p className="text-xs text-[#64748b] mt-0.5 line-clamp-1">{d.reason}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-bold text-[#0f172a]">{d.amount}</div>
                  <AdminStatusBadge status={d.severity} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Ledger Table */}
      <section className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-[#f1f5f9] flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#0f172a]">Recent Platform Transactions</h3>
            <p className="text-xs text-[#64748b]">Real-time ticket settlements and organiser payouts</p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/admin/transactions")}
            className="text-xs font-semibold text-[#008A52] hover:underline cursor-pointer"
          >
            Full Ledger →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#f1f5f9] text-[11px] font-bold uppercase text-[#94a3b8] tracking-wider bg-[#fafafa]">
                <th className="py-3 px-5">Reference</th>
                <th className="py-3 px-5">Party</th>
                <th className="py-3 px-5">Event / Batch</th>
                <th className="py-3 px-5">Gross</th>
                <th className="py-3 px-5">Fee</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {filteredTxns.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#0f172a]">{t.id}</td>
                  <td className="py-3.5 px-5 font-semibold text-[#0f172a]">{t.party}</td>
                  <td className="py-3.5 px-5 text-[#64748b]">{t.event}</td>
                  <td className="py-3.5 px-5 font-bold text-[#0f172a]">{t.gross}</td>
                  <td className="py-3.5 px-5 font-semibold text-emerald-600">{t.platformFee}</td>
                  <td className="py-3.5 px-5">
                    <AdminStatusBadge status={t.status} />
                  </td>
                </tr>
              ))}
              {filteredTxns.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs text-[#64748b]">
                    <CheckCircle2 className="w-5 h-5 mx-auto mb-1 text-slate-300" />
                    No matching transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminOverviewPage;
