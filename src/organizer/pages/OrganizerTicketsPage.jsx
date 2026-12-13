import { useState, useMemo } from "react";
import { getUser } from "@/lib/auth/storage";
import { Download, Search, CheckCircle2, Ticket } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

export function OrganizerTicketsPage() {
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [eventFilter, setEventFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [toastMsg, setToastMsg] = useState("");

  const [tickets, setTickets] = useState([
    {
      ref: "PQ-8F8A887ED20D46A3",
      event: "guopi (Copy)",
      eventDate: "1 Oct 2026",
      tier: "General Admission",
      attendeeName: "manohar",
      attendeeEmail: "manoharprasadmedisetti@gmail.com",
      meta: "name: man · veg: true",
      price: 0,
      status: "Active",
      date: "18 Sept 2026",
      time: "21:51",
    },
    {
      ref: "PQ-F614D83EBEF915CB",
      event: "y7tku",
      eventDate: "26 Aug 2026",
      tier: "General Admission",
      attendeeName: "Salapu Rakesh",
      attendeeEmail: "salapurakesh22@gmail.com",
      meta: "tier: Phase 1",
      price: 0,
      status: "Active",
      date: "25 Aug 2026",
      time: "14:10",
    },
    {
      ref: "PQ-291AA010BB7C4148",
      event: "Suncoast Electronic Beat 2026",
      eventDate: "20 Nov 2026",
      tier: "VIP Lounge",
      attendeeName: "Alex Turner",
      attendeeEmail: "alex.t@gmail.com",
      meta: "fast-track: true",
      price: 75,
      status: "Active",
      date: "12 Nov 2026",
      time: "19:44",
    },
    {
      ref: "PQ-710CC18917AA8821",
      event: "dsp Live in Dublin",
      eventDate: "15 Dec 2026",
      tier: "General Admission",
      attendeeName: "Sarah Jenkins",
      attendeeEmail: "sarah.j@outlook.com",
      meta: "gate: 1",
      price: 35,
      status: "Checked In",
      date: "14 Nov 2026",
      time: "11:20",
    },
  ]);

  const uniqueEvents = useMemo(
    () => Array.from(new Set(tickets.map((t) => t.event))),
    [tickets]
  );

  const filteredTickets = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return tickets.filter((t) => {
      const matchesSearch =
        !q ||
        t.attendeeName.toLowerCase().includes(q) ||
        t.attendeeEmail.toLowerCase().includes(q) ||
        t.ref.toLowerCase().includes(q) ||
        t.event.toLowerCase().includes(q);
      if (!matchesSearch) return false;
      if (eventFilter !== "all" && t.event !== eventFilter) return false;
      if (
        statusFilter !== "all" &&
        t.status.toLowerCase() !== statusFilter.toLowerCase()
      )
        return false;
      return true;
    });
  }, [tickets, searchQuery, eventFilter, statusFilter]);

  const totalRevenue = tickets.reduce((sum, t) => sum + t.price, 0);

  const handleExport = (rows) => {
    const header = ["Ref", "Event", "Tier", "Attendee", "Email", "Price", "Status", "Date"];
    const csvRows = [
      header.join(","),
      ...rows.map((r) =>
        [
          r.ref,
          `"${r.event}"`,
          `"${r.tier}"`,
          `"${r.attendeeName}"`,
          r.attendeeEmail,
          `€${r.price.toFixed(2)}`,
          r.status,
          `"${r.date} ${r.time}"`,
        ].join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "passqo-tickets.csv";
    a.click();
    URL.revokeObjectURL(url);
    setToastMsg(`Exported ${rows.length} ticket rows to CSV!`);
    setTimeout(() => setToastMsg(""), 2500);
  };

  const handleCheckIn = (ref) => {
    setTickets((prev) =>
      prev.map((t) => (t.ref === ref ? { ...t, status: "Checked In" } : t))
    );
    setToastMsg(`Ticket ${ref} checked in!`);
    setTimeout(() => setToastMsg(""), 2200);
  };

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="tickets"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Tickets"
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
              Tickets
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
              All tickets sold across your events, check-in statuses, and exports
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleExport(filteredTickets)}
            className="h-10 px-4 rounded-xl bg-white border border-[#e2e8f0] hover:border-[#0f172a] text-xs font-bold text-[#0f172a] flex items-center gap-2 transition-colors cursor-pointer shadow-2xs self-start sm:self-auto"
          >
            <Download className="w-4 h-4 text-[#64748b]" />
            <span>Export CSV</span>
          </button>
        </section>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* 3 KPI Stat Cards + Revenue Banner */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-xs">
            <span className="text-xs font-semibold text-[#64748b] block">
              Total Sold
            </span>
            <span className="font-display font-extrabold text-3xl text-[#0f172a] mt-1 block">
              {tickets.length}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-xs">
            <span className="text-xs font-semibold text-[#64748b] block">
              Active
            </span>
            <span className="font-display font-extrabold text-3xl text-[#00C896] mt-1 block">
              {tickets.filter((t) => t.status === "Active").length}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-xs">
            <span className="text-xs font-semibold text-[#64748b] block">
              Checked In
            </span>
            <span className="font-display font-extrabold text-3xl text-[#0f172a] mt-1 block">
              {tickets.filter((t) => t.status === "Checked In").length}
            </span>
          </div>

          <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-2xl p-5 text-white shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Total Ticket Revenue
              </span>
              <Ticket className="w-4 h-4 text-[#00C896]" />
            </div>
            <span className="font-display font-black text-3xl text-white mt-1 block">
              €{totalRevenue.toFixed(2)}
            </span>
          </div>
        </section>

        {/* Search & Dropdown Filters */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3.5 sm:p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-lg">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search attendee, ticket ref, event..."
              className="w-full h-9 pl-9 pr-3.5 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#00C896] transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={eventFilter}
              onChange={(e) => setEventFilter(e.target.value)}
              className="h-9 px-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs font-semibold text-[#0f172a] focus:outline-none focus:border-[#00C896] cursor-pointer"
            >
              <option value="all">All events</option>
              {uniqueEvents.map((ev) => (
                <option key={ev} value={ev}>
                  {ev}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-9 px-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs font-semibold text-[#0f172a] focus:outline-none focus:border-[#00C896] cursor-pointer"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="checked in">Checked In</option>
            </select>
          </div>
        </div>

        {/* Tickets Table */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
          <div className="p-4 border-b border-[#f1f5f9] text-xs font-bold text-[#64748b]">
            {filteredTickets.length}{" "}
            {filteredTickets.length === 1 ? "ticket" : "tickets"}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#f1f5f9] text-[11px] font-extrabold uppercase text-[#94a3b8] tracking-wider bg-[#f8fafc]">
                  <th className="py-3 px-4">REF</th>
                  <th className="py-3 px-4">EVENT</th>
                  <th className="py-3 px-4">TIER</th>
                  <th className="py-3 px-4">ATTENDEE</th>
                  <th className="py-3 px-4">PRICE</th>
                  <th className="py-3 px-4">STATUS</th>
                  <th className="py-3 px-4">DATE</th>
                  <th className="py-3 px-4 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-xs">
                {filteredTickets.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-10 text-center text-xs text-[#64748b]"
                    >
                      No tickets match your current filters.
                    </td>
                  </tr>
                ) : (
                  filteredTickets.map((t) => (
                    <tr
                      key={t.ref}
                      className="hover:bg-[#f8fafc] transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-[11px] text-[#64748b]">
                        {t.ref}
                      </td>
                      <td className="py-3 px-4">
                        <strong className="text-[#0f172a] block">
                          {t.event}
                        </strong>
                        <span className="text-[11px] text-[#94a3b8]">
                          {t.eventDate}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium text-[#475569]">
                        {t.tier}
                      </td>
                      <td className="py-3 px-4">
                        <strong className="text-[#0f172a] block">
                          {t.attendeeName}
                        </strong>
                        <span className="text-[11px] text-[#64748b] block truncate max-w-[220px]">
                          {t.attendeeEmail}
                        </span>
                        <span className="text-[10px] text-[#94a3b8]">
                          {t.meta}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-[#0f172a]">
                        €{t.price.toFixed(2)}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                            t.status === "Active"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-[#00C896]/10 text-[#008A66] border-[#00C896]/30"
                          }`}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[#64748b]">
                        <div className="font-semibold text-[#0f172a]">
                          {t.date}
                        </div>
                        <div className="text-[11px] text-[#94a3b8]">
                          {t.time}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        {t.status === "Active" ? (
                          <button
                            type="button"
                            onClick={() => handleCheckIn(t.ref)}
                            className="px-3 py-1.5 rounded-lg bg-[#00C896]/10 hover:bg-[#00C896] text-[#008A66] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            Check In
                          </button>
                        ) : (
                          <span className="text-[11px] font-semibold text-[#94a3b8]">
                            Admitted
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 border-t border-[#f1f5f9] bg-[#f8fafc] text-xs">
            <span className="text-[#64748b] font-medium">
              Showing {filteredTickets.length} of {tickets.length} tickets
            </span>
            <button
              type="button"
              onClick={() => handleExport(filteredTickets)}
              className="text-[#008A66] hover:underline font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export {filteredTickets.length} rows</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrganizerTicketsPage;
