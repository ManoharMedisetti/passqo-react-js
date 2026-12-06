import { useState } from "react";
import { ScrollText } from "lucide-react";
import { AdminLayout } from "../components/AdminLayout";
import { AdminPageHeader } from "../components/AdminUi";
import { INITIAL_AUDIT_LOGS } from "../data/adminMockData";

export function AdminAuditLogsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = INITIAL_AUDIT_LOGS.filter((log) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      !q ||
      log.actor.toLowerCase().includes(q) ||
      log.action.toLowerCase().includes(q) ||
      log.target.toLowerCase().includes(q) ||
      log.detail.toLowerCase().includes(q)
    );
  });

  return (
    <AdminLayout
      activeId="audit-logs"
      title="Audit Logs"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Filter actor, action, target..."
    >
      <AdminPageHeader
        title="Immutable Admin Audit Trail"
        subtitle="Chronological record of every KYC decision, event moderation action, payout hold, and settings change."
      />

      <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#f1f5f9] text-[11px] font-bold uppercase text-[#94a3b8] tracking-wider bg-[#fafafa]">
                <th className="py-3.5 px-5">Timestamp</th>
                <th className="py-3.5 px-5">Actor</th>
                <th className="py-3.5 px-5">Action</th>
                <th className="py-3.5 px-5">Target Entity</th>
                <th className="py-3.5 px-5">Details</th>
                <th className="py-3.5 px-5">Source IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-5 font-mono text-[11px] text-[#64748b] whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="py-4 px-5">
                    <p className="font-bold text-[#0f172a]">{log.actor}</p>
                    <p className="text-[10px] text-[#64748b]">{log.role}</p>
                  </td>
                  <td className="py-4 px-5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#F0FDF9] border border-[#00C896]/20 text-[#0f172a] font-mono text-[11px] font-semibold">
                      <ScrollText className="w-3 h-3 text-[#00C896]" />
                      {log.action}
                    </span>
                  </td>
                  <td className="py-4 px-5 font-semibold text-[#0f172a]">{log.target}</td>
                  <td className="py-4 px-5 text-[#475569]">{log.detail}</td>
                  <td className="py-4 px-5 font-mono text-[11px] text-[#64748b]">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminAuditLogsPage;
