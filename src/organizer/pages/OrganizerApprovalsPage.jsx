import { useState, useMemo } from "react";
import { getUser } from "@/lib/auth/storage";
import { CheckCircle2, Search } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

export function OrganizerApprovalsPage() {
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("pending");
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
      avatarColor: "bg-[#0f172a]",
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
      avatarColor: "bg-indigo-600",
    },
  ]);

  const handleAction = (id, approved) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: approved ? "approved" : "declined" } : r
      )
    );
    setToastMsg(
      approved ? "Request Approved! Pass dispatched." : "Request Declined."
    );
    setTimeout(() => setToastMsg(""), 2500);
  };

  const counts = useMemo(
    () => ({
      pending: requests.filter((r) => r.status === "pending").length,
      approved: requests.filter((r) => r.status === "approved").length,
      declined: requests.filter((r) => r.status === "declined").length,
      all: requests.length,
    }),
    [requests]
  );

  const filteredRequests = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return requests.filter((r) => {
      const match =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.organization.toLowerCase().includes(q) ||
        r.event.toLowerCase().includes(q) ||
        r.passType.toLowerCase().includes(q);
      if (!match) return false;
      if (activeTab === "all") return true;
      return r.status === activeTab;
    });
  }, [requests, activeTab, searchQuery]);

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="approvals"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Approvals"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-12 space-y-6">
        {/* Action Header */}
        <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
              Approvals
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
              Moderation queue for VIP credentials, restricted registration, and press passes
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "pending", label: `Pending (${counts.pending})` },
              { id: "approved", label: `Approved (${counts.approved})` },
              { id: "declined", label: `Declined (${counts.declined})` },
              { id: "all", label: `All (${counts.all})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#0f172a] text-white"
                    : "bg-[#f8fafc] text-[#64748b] border border-[#e2e8f0] hover:text-[#0f172a]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3.5 shadow-xs">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search approvals by name, media, or event..."
              className="w-full h-9 pl-9 pr-3.5 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#00C896]"
            />
          </div>
        </div>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Requests List */}
        <div className="space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-10 text-center text-xs text-[#64748b]">
              No approval requests in this tab.
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div
                key={req.id}
                className={`bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs transition-all ${
                  req.status !== "pending" ? "opacity-75 bg-[#f8fafc]" : ""
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${req.avatarColor} text-white font-bold text-base flex items-center justify-center flex-shrink-0`}
                    >
                      {req.initials}
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display font-extrabold text-base text-[#0f172a]">
                        {req.name} ·{" "}
                        <span className="text-[#64748b] font-semibold">
                          {req.organization}
                        </span>
                      </h3>
                      <p className="text-xs text-[#64748b]">
                        Requesting:{" "}
                        <strong className="text-[#008A66]">{req.passType}</strong>{" "}
                        for <em>{req.event}</em>
                      </p>
                      <p className="text-xs text-[#64748b] bg-[#f8fafc] p-3 rounded-xl border border-[#e2e8f0] mt-2 italic">
                        "{req.note}"
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 self-end md:self-start flex-shrink-0">
                    {req.status === "pending" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleAction(req.id, false)}
                          className="h-9 px-4 rounded-xl bg-white border border-[#e2e8f0] hover:border-rose-300 hover:text-rose-600 text-xs font-bold text-[#64748b] transition-colors cursor-pointer"
                        >
                          Decline
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAction(req.id, true)}
                          className="h-9 px-5 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                        >
                          Approve Access
                        </button>
                      </>
                    ) : req.status === "approved" ? (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ✓ Approved
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200">
                        ✕ Declined
                      </span>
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
