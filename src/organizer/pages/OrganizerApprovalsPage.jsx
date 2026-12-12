import { useState } from "react";
import { getUser } from "@/lib/auth/storage";
import { CheckCircle2, RotateCcw, Search } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

export function OrganizerApprovalsPage() {
  const [user] = useState(() => getUser() || { name: "man events", email: "manohar@passqo.com" });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("pending");
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMsg, setToastMsg] = useState("");

  const [requests, setRequests] = useState([
    {
      id: "req-1",
      initials: "DM",
      name: "David Miller",
      organization: "PitchBook Media",
      passType: "Press & Backstage Pass",
      event: "Suncoast Electronic Beat 2026",
      note: "Covering upcoming electronic producers on India's coastal scene for PitchBook Music Weekly.",
      status: "pending",
      avatarColor: "bg-[#00C896]",
    },
    {
      id: "req-2",
      initials: "ER",
      name: "Elena Rostova",
      organization: "Guest Artist",
      passType: "VIP Artist Lounge + 1 Guest",
      event: "dsp Live in Dublin",
      note: "Direct invite from dsp headline team.",
      status: "pending",
      avatarColor: "bg-[#10B981]",
    },
    {
      id: "req-3",
      initials: "KL",
      name: "Kenji Liu",
      organization: "Tokyo Sound Records",
      passType: "Industry Scout Access",
      event: "guopi (Copy)",
      note: "Looking for collaborative electronic remix tracks.",
      status: "pending",
      avatarColor: "bg-[#8B5CF6]",
    },
  ]);

  const handleAction = (id, nextStatus) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r))
    );
    setToastMsg(
      nextStatus === "approved"
        ? "Request Approved! Pass dispatched."
        : nextStatus === "declined"
        ? "Request Declined."
        : "Request moved back to Pending."
    );
    setTimeout(() => setToastMsg(""), 2500);
  };

  const filteredRequests = requests.filter((r) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.organization.toLowerCase().includes(q) ||
      r.event.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (statusFilter === "all") return true;
    return r.status === statusFilter;
  });

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="approvals"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Approvals"
        subtitle="Review press, VIP, and guestlist pass requests"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-12 space-y-6">

        {/* Action Header */}
        <section className="bg-white rounded-3xl border border-[#EDE8E1] p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0F172A] tracking-tight">
              Guest &amp; VIP Approvals
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              Review and dispatch backstage passes, press credentials, and VIP guestlist applications
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "pending", label: `Pending (${requests.filter((r) => r.status === "pending").length})` },
              { id: "approved", label: `Approved (${requests.filter((r) => r.status === "approved").length})` },
              { id: "declined", label: `Declined (${requests.filter((r) => r.status === "declined").length})` },
              { id: "all", label: `All (${requests.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === tab.id
                    ? "bg-[#0F172A] text-white"
                    : "bg-[#F8FAFC] text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Search Toolbar */}
        <div className="bg-white rounded-2xl border border-[#EDE8E1] p-3 flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guest, organization, or event..."
              className="w-full h-9 pl-9 pr-3.5 rounded-full bg-[#F8FAFC] border border-[#EDE8E1] text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#00C896]"
            />
          </div>
        </div>

        {toastMsg && (
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Requests List matching approvals.html */}
        <div className="space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#EDE8E1] p-10 text-center space-y-2.5">
              <p className="text-sm font-bold text-[#0F172A]">No {statusFilter === "all" ? "" : statusFilter} requests</p>
              <p className="text-xs text-[#64748B]">Switch filter tabs or clear your search to view other applications.</p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter("all");
                  setSearchQuery("");
                }}
                className="h-8 px-4 rounded-full border border-[#EDE8E1] bg-white hover:border-[#0F172A] text-xs font-bold text-[#0F172A] cursor-pointer"
              >
                Show All Requests
              </button>
            </div>
          ) : (
            filteredRequests.map((req) => (
            <div
              key={req.id}
              className={`bg-white rounded-3xl border border-[#EDE8E1] p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all ${
                req.status !== "pending" ? "bg-[#FAFAFA]" : ""
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl ${req.avatarColor} text-white font-bold text-base flex items-center justify-center flex-shrink-0 shadow-2xs`}
                  >
                    {req.initials}
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-base text-[#0F172A]">
                      {req.name} · <span className="text-[#64748B] font-semibold">{req.organization}</span>
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Requesting: <strong className="text-[#FF4E7A]">{req.passType}</strong> for{" "}
                      <em>{req.event}</em>
                    </p>
                    <p className="text-xs text-[#64748B] bg-[#F8FAFC] p-3 rounded-xl border border-[#EDE8E1] mt-2 italic">
                      "{req.note}"
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 self-end md:self-start flex-shrink-0">
                  {req.status === "pending" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleAction(req.id, "declined")}
                        className="px-4 py-2 rounded-full bg-white border border-[#EDE8E1] hover:border-rose-300 hover:text-rose-600 text-xs font-bold text-[#64748B] transition-colors cursor-pointer"
                      >
                        Decline
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAction(req.id, "approved")}
                        className="px-5 py-2 rounded-full bg-[#FF4E7A] hover:bg-[#E03A64] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                      >
                        Approve Access
                      </button>
                    </>
                  ) : (
                    <>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          req.status === "approved"
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                            : "bg-rose-50 text-rose-600 border-rose-200"
                        }`}
                      >
                        {req.status === "approved" ? "✓ Approved" : "✕ Declined"}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAction(req.id, "pending")}
                        title="Re-open to pending"
                        className="px-3 py-1 rounded-full border border-[#EDE8E1] bg-white hover:border-[#0F172A] text-xs font-bold text-[#475569] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Undo</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))
          )}
        </div>
      </main>
    </div>
  );
}

export default OrganizerApprovalsPage;

