import { useState } from "react";
import { Star, Check, Ban, Eye, MapPin, Calendar } from "lucide-react";
import { AdminLayout } from "../components/AdminLayout";
import {
  AdminPageHeader,
  AdminFilterTabs,
  AdminStatusBadge,
  AdminSlideOver,
} from "../components/AdminUi";
import { INITIAL_ADMIN_EVENTS } from "../data/adminMockData";

export function AdminEventsPage() {
  const [events, setEvents] = useState(INITIAL_ADMIN_EVENTS);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const counts = {
    all: events.length,
    published: events.filter((e) => e.status === "published").length,
    pending_review: events.filter((e) => e.status === "pending_review").length,
    flagged: events.filter((e) => e.status === "flagged").length,
  };

  const filtered = events.filter((e) => {
    const matchesTab = statusFilter === "all" || e.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.organiser.toLowerCase().includes(q) ||
      e.city.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const updateEventStatus = (id, status, msg) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    if (selectedEvent?.id === id) {
      setSelectedEvent((prev) => (prev ? { ...prev, status } : null));
    }
    showToast(msg);
  };

  const toggleFeatured = (id) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, featured: !e.featured } : e))
    );
    showToast("Updated featured placement on PassQo Home.");
  };

  return (
    <AdminLayout
      activeId="events"
      title="Events Moderation"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Search events, organisers, cities..."
      toastMessage={toast}
    >
      <AdminPageHeader
        title="Platform Events Directory & Moderation"
        subtitle="Approve new event listings, manage featured hero placements, and suspend policy-violating events."
        actions={
          <AdminFilterTabs
            activeId={statusFilter}
            onChange={setStatusFilter}
            tabs={[
              { id: "all", label: "All", count: counts.all },
              { id: "published", label: "Published", count: counts.published },
              { id: "pending_review", label: "Pending Review", count: counts.pending_review },
              { id: "flagged", label: "Flagged", count: counts.flagged },
            ]}
          />
        }
      />

      <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#f1f5f9] text-[11px] font-bold uppercase text-[#94a3b8] tracking-wider bg-[#fafafa]">
                <th className="py-3.5 px-5">Event</th>
                <th className="py-3.5 px-5">Organiser</th>
                <th className="py-3.5 px-5">Tickets</th>
                <th className="py-3.5 px-5">Gross Sales</th>
                <th className="py-3.5 px-5">Featured</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {filtered.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-5">
                    <p className="font-bold text-[#0f172a] text-sm">{evt.title}</p>
                    <p className="text-[11px] text-[#64748b] mt-0.5">
                      {evt.category} · {evt.city} · {evt.date}
                    </p>
                  </td>
                  <td className="py-4 px-5 font-medium text-[#475569]">{evt.organiser}</td>
                  <td className="py-4 px-5 font-mono text-[#0f172a]">
                    {evt.ticketsSold} / {evt.capacity}
                  </td>
                  <td className="py-4 px-5 font-bold text-[#0f172a]">{evt.grossRevenue}</td>
                  <td className="py-4 px-5">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(evt.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                        evt.featured
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-slate-50 text-slate-500 border-slate-200 hover:text-[#0f172a]"
                      }`}
                    >
                      <Star className={`w-3 h-3 ${evt.featured ? "fill-amber-500 text-amber-500" : ""}`} />
                      <span>{evt.featured ? "Featured" : "Standard"}</span>
                    </button>
                  </td>
                  <td className="py-4 px-5">
                    <AdminStatusBadge status={evt.status} />
                  </td>
                  <td className="py-4 px-5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(evt)}
                        className="px-2.5 py-1.5 rounded-lg border border-[#e2e8f0] hover:bg-slate-100 text-xs font-semibold text-[#0f172a] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                      {evt.status !== "published" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateEventStatus(evt.id, "published", `"${evt.title}" published live.`)
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                      )}
                      {evt.status !== "suspended" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateEventStatus(evt.id, "suspended", `"${evt.title}" suspended from listings.`)
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Ban className="w-3.5 h-3.5" />
                          <span>Suspend</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-xs text-[#64748b]">
                    No events match your current search or status filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminSlideOver
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title || "Event Inspection"}
        subtitle={selectedEvent?.organiser}
        footer={
          selectedEvent && (
            <>
              <button
                type="button"
                onClick={() =>
                  updateEventStatus(
                    selectedEvent.id,
                    "suspended",
                    `"${selectedEvent.title}" suspended.`
                  )
                }
                className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold cursor-pointer"
              >
                Suspend Event
              </button>
              <button
                type="button"
                onClick={() =>
                  updateEventStatus(
                    selectedEvent.id,
                    "published",
                    `"${selectedEvent.title}" approved & live.`
                  )
                }
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
              >
                Approve Listing
              </button>
            </>
          )
        }
      >
        {selectedEvent && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase font-bold text-[#94a3b8]">Listing Status</p>
                <div className="mt-1">
                  <AdminStatusBadge status={selectedEvent.status} />
                </div>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase font-bold text-[#94a3b8]">Gross Revenue</p>
                <p className="text-lg font-bold text-[#0f172a]">{selectedEvent.grossRevenue}</p>
              </div>
            </div>

            <div className="space-y-2.5 p-4 rounded-xl border border-[#e2e8f0]">
              <div className="flex items-center gap-2 text-[#475569]">
                <MapPin className="w-4 h-4 text-[#FF4E7A]" />
                <span>
                  {selectedEvent.venue}, {selectedEvent.city}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#475569]">
                <Calendar className="w-4 h-4 text-[#FF4E7A]" />
                <span>{selectedEvent.date}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-[#e2e8f0] space-y-2">
              <div className="flex justify-between">
                <span className="text-[#64748b]">Ticket Sell-Through</span>
                <span className="font-bold text-[#0f172a]">
                  {selectedEvent.ticketsSold} / {selectedEvent.capacity}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#FF4E7A] rounded-full"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round((selectedEvent.ticketsSold / Math.max(1, selectedEvent.capacity)) * 100)
                    )}%`,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </AdminSlideOver>
    </AdminLayout>
  );
}

export default AdminEventsPage;
