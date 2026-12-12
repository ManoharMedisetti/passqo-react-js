import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getUser } from "@/lib/auth/storage";
import { MOCK_EVENTS } from "@/lib/mockData";
import { categoryLabel } from "@/lib/eventCategories";
import {
  Plus,
  Search,
  Eye,
  EyeOff,
  Pencil,
  Copy,
  Trash2,
  Layers,
  CheckCircle2,
  ExternalLink,
  X,
  AlertTriangle,
} from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";
import { CreateEventModal } from "../components/CreateEventModal";

function getInitialOrganizerEvents() {
  return MOCK_EVENTS.map((m, idx) => {
    const isUnlimited = idx === 2 || idx === 6;
    const total = isUnlimited
      ? null
      : m.ticketTiers?.reduce((sum, t) => sum + (t.quantity || 0), 0) ||
        (m.totalSold ? m.totalSold + 250 : 500);
    const sold = m.totalSold || 0;
    const revenue = Math.round(sold * (m.minPrice || 0));

    let status = "live";
    let statusLabel = "Live";
    let isPublished = true;
    if (idx === 3 || idx === 6) {
      status = "draft";
      statusLabel = "Draft";
      isPublished = false;
    } else if (idx === 7) {
      status = "ended";
      statusLabel = "Ended";
      isPublished = true;
    }

    const formattedDate = new Date(m.date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    return {
      id: m.id,
      slug: m.slug,
      title: m.name,
      venue: [m.venue, m.city].filter(Boolean).join(", "),
      status,
      statusLabel,
      date: formattedDate,
      category: categoryLabel(m.category),
      sold,
      total,
      revenue,
      currency: m.timezone?.startsWith("Asia/") ? "₹" : "€",
      image: m.image || null,
      isPublished,
    };
  });
}

const CATEGORY_BADGE_MAP = {
  Community: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  Education: "bg-purple-50 text-purple-700 border-purple-200/70",
  Other: "bg-slate-100 text-slate-600 border-slate-200",
  "Music and Entertainment": "bg-pink-50 text-[#E11D48] border-pink-200/70",
  Business: "bg-teal-50 text-[#008A66] border-teal-200/70",
};

const STATUS_BADGE_MAP = {
  ended: "bg-slate-100 text-slate-600 border-slate-200",
  draft: "bg-slate-100 text-slate-700 border-slate-200",
  live: "bg-[#00C896]/12 text-[#008A66] border-[#00C896]/30",
};

export function OrganizerEventsPage() {
  const [searchParams] = useSearchParams();
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get("q") || "");
  const [sortBy, setSortBy] = useState("default");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [events, setEvents] = useState(getInitialOrganizerEvents);
  const [confirmDeleteEvent, setConfirmDeleteEvent] = useState(null);
  const [toast, setToast] = useState("");

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const handleEventCreated = (newEvt) => {
    const formattedDate = newEvt.date
      ? new Date(newEvt.date).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "TBA";
    const isDraft = newEvt.status === "DRAFT";
    const createdItem = {
      id: newEvt.id,
      slug: newEvt.slug || newEvt.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: newEvt.name,
      venue: [newEvt.venue, newEvt.city].filter(Boolean).join(", ") || "TBA",
      status: isDraft ? "draft" : "live",
      statusLabel: isDraft ? "Draft" : "Live",
      date: formattedDate,
      category: categoryLabel(newEvt.category),
      sold: 0,
      total: newEvt.totalCapacity || 50,
      revenue: 0,
      currency: "€",
      image: newEvt.image || null,
      isPublished: !isDraft,
    };
    setEvents((prev) => [createdItem, ...prev]);
    flash(`"${createdItem.title}" added to My Events.`);
  };

  const handleToggleVisibility = (id) => {
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== id) return ev;
        const nextPublished = !ev.isPublished;
        flash(
          nextPublished
            ? `"${ev.title}" is now visible.`
            : `"${ev.title}" moved to Draft.`
        );
        return {
          ...ev,
          isPublished: nextPublished,
          status: nextPublished ? (ev.status === "ended" ? "ended" : "live") : "draft",
          statusLabel: nextPublished ? (ev.status === "ended" ? "Ended" : "Live") : "Draft",
        };
      })
    );
  };

  const handleDuplicate = (evt) => {
    const copy = {
      ...evt,
      id: `org-evt-${Date.now()}`,
      slug: `${evt.slug}-copy`,
      title: `${evt.title} (Copy)`,
      status: "draft",
      statusLabel: "Draft",
      isPublished: false,
    };
    setEvents((prev) => [copy, ...prev]);
    flash(`Duplicated "${evt.title}".`);
  };

  const handleConfirmDelete = () => {
    if (!confirmDeleteEvent) return;
    setEvents((prev) => prev.filter((e) => e.id !== confirmDeleteEvent.id));
    flash(`Removed "${confirmDeleteEvent.title}".`);
    setConfirmDeleteEvent(null);
  };

  const filteredEvents = useMemo(() => {
    const list = events.filter((ev) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q);
      if (!matchesSearch) return false;
      if (activeFilter === "all") return true;
      return ev.status === activeFilter;
    });

    if (sortBy === "sold-desc") {
      return [...list].sort((a, b) => (b.sold || 0) - (a.sold || 0));
    }
    if (sortBy === "revenue-desc") {
      return [...list].sort((a, b) => (b.revenue || 0) - (a.revenue || 0));
    }
    if (sortBy === "title-asc") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [events, searchQuery, activeFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="events"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onCreateEventClick={() => setIsCreateModalOpen(true)}
      />

      <OrganizerHeader
        title="My Events"
        subtitle="Manage visibility, ticket capacity, and event listings"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        onCreateEventClick={() => setIsCreateModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-14 space-y-5 max-w-7xl mx-auto">
        {/* Header matching screenshot schema */}
        <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
              My Events
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
              {events.length} {events.length === 1 ? "event" : "events"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="h-10 px-4 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>New Event</span>
          </button>
        </section>

        {toast && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-3.5 sm:p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
            {[
              { id: "all", label: `All (${events.length})` },
              {
                id: "live",
                label: `Live (${events.filter((e) => e.status === "live").length})`,
              },
              {
                id: "draft",
                label: `Draft (${events.filter((e) => e.status === "draft").length})`,
              },
              {
                id: "ended",
                label: `Ended (${events.filter((e) => e.status === "ended").length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeFilter === tab.id
                    ? "bg-[#0F172A] text-white"
                    : "text-[#64748B] hover:text-[#0F172A] hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 w-full md:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort events"
              className="h-9 px-3 rounded-full bg-[#F8FAFC] border border-[#e2e8f0] text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#00C896] cursor-pointer"
            >
              <option value="default">Sort: Default</option>
              <option value="sold-desc">Most Tickets Sold</option>
              <option value="revenue-desc">Highest Revenue</option>
              <option value="title-asc">Title (A–Z)</option>
            </select>

            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search event, venue, category..."
                className="w-full h-9 pl-9 pr-8 rounded-full bg-[#F8FAFC] border border-[#e2e8f0] text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#00C896] focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Exact Schema Events Table: EVENT | DATE | CATEGORY | TICKETS | REVENUE | ACTIONS */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
          {filteredEvents.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <Layers className="w-10 h-10 text-[#94a3b8] mx-auto" />
              <h3 className="text-base font-bold text-[#0f172a]">No events match your filters</h3>
              <p className="text-xs text-[#64748b] max-w-sm mx-auto">
                Clear your search or filter selection, or create a new event listing.
              </p>
              <div className="flex items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveFilter("all");
                  }}
                  className="h-9 px-4 rounded-xl border border-[#e2e8f0] bg-white hover:bg-slate-50 text-xs font-bold text-[#0f172a] cursor-pointer transition-colors"
                >
                  Clear Filters
                </button>
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(true)}
                  className="h-9 px-4 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Create Event</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#f1f5f9] text-[11px] font-bold uppercase text-[#94a3b8] tracking-wider bg-[#fafafa]">
                    <th className="py-3.5 px-5">Event</th>
                    <th className="py-3.5 px-5">Date</th>
                    <th className="py-3.5 px-5">Category</th>
                    <th className="py-3.5 px-5">Tickets</th>
                    <th className="py-3.5 px-5">Revenue</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9] text-xs">
                  {filteredEvents.map((evt) => {
                    const isUnlimited = evt.total === null || evt.total === undefined;
                    const percent =
                      !isUnlimited && evt.total > 0
                        ? Math.min(100, Math.round((evt.sold / evt.total) * 100))
                        : 0;
                    const catStyle =
                      CATEGORY_BADGE_MAP[evt.category] || CATEGORY_BADGE_MAP.Other;
                    const statusStyle =
                      STATUS_BADGE_MAP[evt.status] || STATUS_BADGE_MAP.draft;

                    return (
                      <tr
                        key={evt.id}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        {/* EVENT */}
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3.5">
                            <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 border border-black/5 bg-gradient-to-br from-[#F3E8FF] via-[#FCE7F3] to-[#DCFCE7]">
                              {evt.image && (
                                <img
                                  src={evt.image}
                                  alt={evt.title}
                                  className="w-full h-full object-cover"
                                />
                              )}
                            </div>
                            <div className="min-w-0 space-y-1">
                              <p className="font-bold text-sm text-[#0f172a] truncate">
                                {evt.title}
                              </p>
                              <p className="text-[11px] text-[#64748b] truncate">
                                {evt.venue}
                              </p>
                              <span
                                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusStyle}`}
                              >
                                {evt.statusLabel}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* DATE */}
                        <td className="py-4 px-5 text-[#475569] font-medium whitespace-nowrap">
                          {evt.date}
                        </td>

                        {/* CATEGORY */}
                        <td className="py-4 px-5">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap ${catStyle}`}
                          >
                            {evt.category}
                          </span>
                        </td>

                        {/* TICKETS */}
                        <td className="py-4 px-5 min-w-[140px]">
                          <div className="space-y-1.5">
                            <span className="font-bold text-[#0f172a] block">
                              {evt.sold} / {isUnlimited ? "∞" : evt.total}
                            </span>
                            <div className="w-28 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[#00C896]"
                                style={{
                                  width: isUnlimited
                                    ? evt.sold > 0
                                      ? "12%"
                                      : "0%"
                                    : `${percent}%`,
                                }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* REVENUE */}
                        <td className="py-4 px-5 font-bold text-[#0f172a] whitespace-nowrap">
                          {evt.currency}
                          {evt.revenue}
                        </td>

                        {/* ACTIONS */}
                        <td className="py-4 px-5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleToggleVisibility(evt.id)}
                              title={
                                evt.isPublished ? "Unpublish to Draft" : "Publish Event"
                              }
                              className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                                evt.isPublished
                                  ? "bg-[#00C896]/12 border-[#00C896]/30 text-[#008A66] hover:bg-[#00C896]/20"
                                  : "bg-slate-50 border-[#e2e8f0] text-[#64748b] hover:text-[#0f172a]"
                              }`}
                            >
                              {evt.isPublished ? (
                                <Eye className="w-4 h-4" />
                              ) : (
                                <EyeOff className="w-4 h-4" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setIsCreateModalOpen(true)}
                              title="Edit Event"
                              className="w-8 h-8 rounded-lg border border-[#00C896]/25 bg-[#00C896]/10 hover:bg-[#00C896]/20 text-[#008A66] flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDuplicate(evt)}
                              title="Duplicate Event"
                              className="w-8 h-8 rounded-lg border border-[#e2e8f0] bg-slate-50 hover:bg-slate-100 text-[#475569] flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>

                            <Link
                              to={`/events/${evt.id}`}
                              title="View Public Listing"
                              aria-label={`View ${evt.title}`}
                              className="w-8 h-8 rounded-lg border border-[#e2e8f0] bg-white hover:bg-slate-50 text-[#475569] flex items-center justify-center transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>

                            <button
                              type="button"
                              onClick={() => setConfirmDeleteEvent(evt)}
                              title="Delete Event"
                              aria-label={`Delete ${evt.title}`}
                              className="w-8 h-8 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      <CreateEventModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={handleEventCreated}
      />

      {/* Safe Delete Confirmation Modal */}
      {confirmDeleteEvent && (
        <div className="fixed inset-0 z-[230] flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-2xl max-w-sm w-full p-5 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#0f172a]">
                  Delete Event?
                </h3>
                <p className="text-xs text-[#64748b] mt-1 leading-relaxed">
                  Are you sure you want to remove{" "}
                  <strong className="text-[#0f172a]">"{confirmDeleteEvent.title}"</strong>?
                  You can unpublish it to Draft instead if you only want to hide it.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteEvent(null)}
                className="h-9 px-4 rounded-xl border border-[#e2e8f0] bg-white hover:bg-slate-50 text-xs font-bold text-[#475569] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="h-9 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrganizerEventsPage;
