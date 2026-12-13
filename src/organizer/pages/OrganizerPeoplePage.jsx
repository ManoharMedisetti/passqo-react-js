import { useState, useMemo } from "react";
import { getUser } from "@/lib/auth/storage";
import { Search, Mail, Download, CheckCircle2, X } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

export function OrganizerPeoplePage() {
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [toastMsg, setToastMsg] = useState("");
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");

  const [attendees, setAttendees] = useState([
    {
      id: "att-1",
      initials: "AJ",
      name: "Alex Turner",
      email: "alex.t@gmail.com",
      event: "guopi (Copy)",
      tier: "VIP Access",
      passId: "#PQ-88941",
      checkedIn: true,
      avatarColor: "bg-gradient-to-tr from-[#00C896] to-[#33D3AB]",
    },
    {
      id: "att-2",
      initials: "SJ",
      name: "Sarah Jenkins",
      email: "sarah.j@outlook.com",
      event: "y7tku",
      tier: "General Admission",
      passId: "#PQ-77120",
      checkedIn: true,
      avatarColor: "bg-gradient-to-tr from-[#10B981] to-[#4ADE80]",
    },
    {
      id: "att-3",
      initials: "RK",
      name: "Rahul Kumar",
      email: "rahul.k@yahoo.in",
      event: "y7tku",
      tier: "General Admission",
      passId: "#PQ-77121",
      checkedIn: true,
      avatarColor: "bg-gradient-to-tr from-[#F59E0B] to-[#FBBF24]",
    },
    {
      id: "att-4",
      initials: "PP",
      name: "Priya Patel",
      email: "priya.patel@gmail.com",
      event: "Suncoast Electronic Beat 2026",
      tier: "Early Bird",
      passId: "#PQ-77122",
      checkedIn: false,
      avatarColor: "bg-gradient-to-tr from-[#0f172a] to-[#475569]",
    },
  ]);

  const flash = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2500);
  };

  const handleCheckIn = (id, name) => {
    setAttendees((prev) =>
      prev.map((a) => (a.id === id ? { ...a, checkedIn: true } : a))
    );
    flash(`${name} checked in!`);
  };

  const handleExportCSV = () => {
    const header = ["Name", "Email", "Event", "Tier", "Pass ID", "Gate Status"];
    const rows = [
      header.join(","),
      ...attendees.map((a) =>
        [
          `"${a.name}"`,
          a.email,
          `"${a.event}"`,
          `"${a.tier}"`,
          a.passId,
          a.checkedIn ? "Checked In" : "Pending",
        ].join(",")
      ),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "passqo-attendees.csv";
    link.click();
    URL.revokeObjectURL(url);
    flash("Attendee CSV exported!");
  };

  const handleSendBroadcast = (e) => {
    e.preventDefault();
    setIsEmailModalOpen(false);
    setEmailSubject("");
    setEmailBody("");
    flash(`Email broadcast queued for ${attendees.length} guests!`);
  };

  const filteredAttendees = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return attendees.filter((a) => {
      const match =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.passId.toLowerCase().includes(q) ||
        a.event.toLowerCase().includes(q);
      if (!match) return false;
      if (filter === "checked-in") return a.checkedIn;
      if (filter === "pending") return !a.checkedIn;
      return true;
    });
  }, [attendees, searchQuery, filter]);

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="people"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="People"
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
              People &amp; Attendees
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
              View registered guests, verified tickets, and gate check-in status
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportCSV}
              className="h-10 px-4 rounded-xl bg-white border border-[#e2e8f0] hover:border-[#0f172a] text-xs font-bold text-[#0f172a] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#64748b]" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => setIsEmailModalOpen(true)}
              className="h-10 px-4 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Email All Guests</span>
            </button>
          </div>
        </section>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Toolbar & Filters */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3.5 sm:p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, or pass ID..."
              className="w-full h-9 pl-9 pr-3.5 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#00C896] transition-all"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
            {[
              { id: "all", label: `All (${attendees.length})` },
              {
                id: "checked-in",
                label: `Checked In (${attendees.filter((a) => a.checkedIn).length})`,
              },
              {
                id: "pending",
                label: `Pending (${attendees.filter((a) => !a.checkedIn).length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? "bg-[#0f172a] text-white"
                    : "text-[#64748b] hover:text-[#0f172a] hover:bg-[#f8fafc]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Attendees Table */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#f1f5f9] text-[11px] font-extrabold uppercase text-[#94a3b8] tracking-wider bg-[#f8fafc]">
                  <th className="py-3 px-4">Attendee</th>
                  <th className="py-3 px-4">Event</th>
                  <th className="py-3 px-4">Ticket Tier</th>
                  <th className="py-3 px-4">Pass ID</th>
                  <th className="py-3 px-4">Gate Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-xs">
                {filteredAttendees.map((att) => (
                  <tr
                    key={att.id}
                    className="hover:bg-[#f8fafc] transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-full ${att.avatarColor} text-white font-bold text-xs flex items-center justify-center flex-shrink-0`}
                        >
                          {att.initials}
                        </div>
                        <div>
                          <strong className="text-[#0f172a] block">
                            {att.name}
                          </strong>
                          <span className="text-[11px] text-[#64748b]">
                            {att.email}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#0f172a]">
                      {att.event}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#475569]">
                      {att.tier}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#64748b]">
                      {att.passId}
                    </td>
                    <td className="py-3 px-4">
                      {att.checkedIn ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          ✓ Checked In
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                          Not Checked In
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {!att.checkedIn && (
                          <button
                            type="button"
                            onClick={() => handleCheckIn(att.id, att.name)}
                            className="px-3 py-1.5 rounded-lg bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            Check In
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            flash(`Pass sent to ${att.name}'s email!`)
                          }
                          className="px-3 py-1.5 rounded-lg bg-white border border-[#e2e8f0] hover:border-[#0f172a] text-xs font-bold text-[#0f172a] transition-colors cursor-pointer"
                        >
                          Resend Pass
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Email Broadcast Modal */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setIsEmailModalOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#f1f5f9]">
              <h3 className="font-display font-bold text-base text-[#0f172a]">
                Email All Guests ({attendees.length})
              </h3>
              <button
                type="button"
                onClick={() => setIsEmailModalOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#64748b] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSendBroadcast} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="e.g. Gate entry & schedule update"
                  className="w-full h-10 px-3 rounded-xl border border-[#e2e8f0] text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  placeholder="Write your announcement to all ticket holders..."
                  className="w-full p-3 rounded-xl border border-[#e2e8f0] text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(false)}
                  className="h-9 px-4 rounded-xl border border-[#e2e8f0] text-xs font-bold text-[#64748b] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold cursor-pointer"
                >
                  Send Broadcast
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrganizerPeoplePage;
