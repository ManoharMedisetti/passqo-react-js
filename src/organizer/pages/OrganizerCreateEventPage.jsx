import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { getUser } from "@/lib/auth/storage";
import {
  EVENT_TYPE_TEMPLATES,
  CURATED_SAMPLE_IMAGES,
} from "../data/eventTemplates";
import {
  Calendar,
  MapPin,
  UploadCloud,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
  Globe,
  Eye,
  Ticket,
  Clock,
  Shield,
  ArrowLeft,
  Image as ImageIcon,
} from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

const DEFAULTS_STORAGE_KEY = "passqo_organizer_event_defaults";
const CUSTOM_EVENTS_STORAGE_KEY = "passqo_organizer_custom_events";

function loadSavedDefaults() {
  try {
    const raw = localStorage.getItem(DEFAULTS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    privateDefault: false,
    publicGuestlist: false,
    collectFeedback: true,
  };
}

export function OrganizerCreateEventPage() {
  const navigate = useNavigate();
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("custom");

  // 1. Event Basics
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("MUSIC_ENTERTAINMENT");
  const [format, setFormat] = useState("IN_PERSON");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState(CURATED_SAMPLE_IMAGES[0].url);

  // 2. Date, Time & Venue
  const [startDate, setStartDate] = useState("2026-11-20T18:30");
  const [endDate, setEndDate] = useState("2026-11-20T23:30");
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("Visakhapatnam, India");
  const [streamUrl, setStreamUrl] = useState("");

  // 3. Ticket Tiers
  const [tiers, setTiers] = useState([
    {
      id: "tier-1",
      name: "General Admission (Phase 1)",
      price: "25",
      quantity: "300",
      isFree: false,
      description: "Standard entry pass",
    },
    {
      id: "tier-2",
      name: "VIP Lounge & Backstage Pass",
      price: "75",
      quantity: "50",
      isFree: false,
      description: "Priority gate + lounge access",
    },
  ]);

  // 4. Visibility & Defaults
  const savedDefaults = useMemo(() => loadSavedDefaults(), []);
  const [isPrivate, setIsPrivate] = useState(savedDefaults.privateDefault);
  const [publicGuestlist, setPublicGuestlist] = useState(
    savedDefaults.publicGuestlist
  );
  const [collectFeedback, setCollectFeedback] = useState(
    savedDefaults.collectFeedback
  );

  useEffect(() => {
    // Keep synced if user updates defaults elsewhere
    const d = loadSavedDefaults();
    setIsPrivate(d.privateDefault);
    setPublicGuestlist(d.publicGuestlist);
    setCollectFeedback(d.collectFeedback);
  }, []);

  const applyTemplate = (key) => {
    setSelectedTemplate(key);
    if (key === "custom") return;
    const tpl = EVENT_TYPE_TEMPLATES[key];
    if (!tpl) return;
    const d = tpl.defaults;
    setTitle(d.name || "");
    setCategory(tpl.category);
    setFormat(d.format || "IN_PERSON");
    setDescription(d.description || "");
    setVenue(d.venue || "");
    setCity(d.city || "");
    if (d.image) setCoverImage(d.image);
    if (Array.isArray(d.tiers) && d.tiers.length > 0) {
      setTiers(
        d.tiers.map((t, idx) => ({
          id: `tpl-tier-${idx}-${Date.now()}`,
          name: t.name,
          price: String(t.price ?? 0),
          quantity: String(t.quantity ?? 100),
          isFree: Number(t.price) === 0,
          description: t.description || "",
        }))
      );
    }
    setToastMsg(`Loaded "${tpl.badge}" template!`);
    setTimeout(() => setToastMsg(""), 2200);
  };

  const handleImageFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCoverImage(reader.result);
        setToastMsg(`Uploaded "${file.name}"`);
        setTimeout(() => setToastMsg(""), 2200);
      }
    };
    reader.readAsDataURL(file);
  };

  const addTier = () => {
    setTiers((prev) => [
      ...prev,
      {
        id: `tier-${Date.now()}`,
        name: `Tier ${prev.length + 1}`,
        price: "0",
        quantity: "100",
        isFree: true,
        description: "",
      },
    ]);
  };

  const updateTier = (id, field, value) => {
    setTiers((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = { ...t, [field]: value };
        if (field === "isFree" && value) next.price = "0";
        return next;
      })
    );
  };

  const removeTier = (id) => {
    if (tiers.length <= 1) return;
    setTiers((prev) => prev.filter((t) => t.id !== id));
  };

  const totalCapacity = tiers.reduce(
    (sum, t) => sum + (parseInt(t.quantity, 10) || 0),
    0
  );
  const lowestPrice = tiers.reduce((min, t) => {
    const p = t.isFree ? 0 : parseFloat(t.price) || 0;
    return min === null || p < min ? p : min;
  }, null);

  const readiness = [
    { label: "Event title added", done: title.trim().length >= 3 },
    { label: "Cover image selected", done: Boolean(coverImage) },
    {
      label: format === "ONLINE" ? "Stream link or venue set" : "Venue & city set",
      done: format === "ONLINE" ? Boolean(streamUrl.trim() || venue.trim()) : Boolean(venue.trim() && city.trim()),
    },
    {
      label: "At least 1 ticket tier configured",
      done: tiers.length > 0 && tiers.every((t) => t.name.trim().length > 0),
    },
  ];
  const readyCount = readiness.filter((r) => r.done).length;

  const handleSave = (asDraft) => {
    const cleanTitle = title.trim() || "Untitled Event";
    const newEvent = {
      id: `org-evt-${Date.now()}`,
      slug: cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: cleanTitle,
      venue:
        format === "ONLINE"
          ? "Online Event"
          : [venue.trim() || "TBA", city.trim()].filter(Boolean).join(", "),
      status: asDraft ? "draft" : "live",
      statusLabel: asDraft ? "Draft" : "Live",
      date: startDate
        ? new Date(startDate).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "TBA",
      category:
        EVENT_TYPE_TEMPLATES[category]?.badge || "Music & Entertainment",
      sold: 0,
      total: totalCapacity || 100,
      revenue: 0,
      currency: "€",
      price: lowestPrice === 0 ? "Free" : `€${(lowestPrice || 0).toFixed(2)}`,
      image: coverImage,
      isPublished: !asDraft,
      isPrivate,
      publicGuestlist,
      collectFeedback,
      tiers,
    };

    try {
      const existingRaw = localStorage.getItem(CUSTOM_EVENTS_STORAGE_KEY);
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(
        CUSTOM_EVENTS_STORAGE_KEY,
        JSON.stringify([newEvent, ...existing])
      );
    } catch {}

    setToastMsg(
      `"${cleanTitle}" ${asDraft ? "saved as Draft" : "published Live"}!`
    );
    setTimeout(() => {
      navigate("/organizer/events");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="create-event"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Create Event"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-16 space-y-6">
        {/* Top Action Header */}
        <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate("/organizer/events")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748b] hover:text-[#0f172a] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>My Events</span>
              </button>
              <span className="text-[#cbd5e1]">/</span>
              <span className="text-xs font-semibold text-[#008A66]">
                Event Studio
              </span>
            </div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
              Create &amp; Upload Event
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b]">
              Configure your event details, upload cover media, set ticket tiers, and publish live.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleSave(true)}
              className="h-10 px-5 rounded-xl bg-white border border-[#e2e8f0] hover:border-[#0f172a] text-xs sm:text-sm font-bold text-[#0f172a] transition-colors cursor-pointer"
            >
              Save as Draft
            </button>
            <button
              type="button"
              onClick={() => handleSave(false)}
              className="h-10 px-6 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publish Event</span>
            </button>
          </div>
        </section>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Quick-Start Template Strip */}
        <section className="bg-white rounded-2xl border border-[#e2e8f0] p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#64748b]">
                Quick-Start Templates
              </h2>
              <p className="text-xs text-[#94a3b8]">
                Optionally pre-fill fields from an event blueprint or build from scratch
              </p>
            </div>
            {selectedTemplate !== "custom" && (
              <button
                type="button"
                onClick={() => setSelectedTemplate("custom")}
                className="text-xs font-semibold text-[#64748b] hover:text-[#0f172a] cursor-pointer"
              >
                Clear selection
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              type="button"
              onClick={() => applyTemplate("custom")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap cursor-pointer ${
                selectedTemplate === "custom"
                  ? "bg-[#0f172a] text-white border-[#0f172a]"
                  : "bg-[#f8fafc] text-[#475569] border-[#e2e8f0] hover:border-[#cbd5e1]"
              }`}
            >
              Blank Event
            </button>
            {Object.entries(EVENT_TYPE_TEMPLATES).slice(0, 6).map(([key, tpl]) => (
              <button
                key={key}
                type="button"
                onClick={() => applyTemplate(key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap cursor-pointer ${
                  selectedTemplate === key
                    ? "bg-[#00C896] text-white border-[#00C896]"
                    : "bg-[#f8fafc] text-[#475569] border-[#e2e8f0] hover:border-[#00C896]/50"
                }`}
              >
                {tpl.badge}
              </button>
            ))}
          </div>
        </section>

        {/* Main 12-Col Full-Width Workspace */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* LEFT 8 COLS: FORM SECTIONS */}
          <div className="xl:col-span-8 space-y-6">
            {/* 1. EVENT BASICS & COVER UPLOAD */}
            <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-[#00C896]/15 text-[#008A66] font-bold text-xs flex items-center justify-center">
                    1
                  </span>
                  <h2 className="font-display font-bold text-base sm:text-lg text-[#0f172a]">
                    Event Basics &amp; Cover Media
                  </h2>
                </div>
                <span className="text-[11px] font-semibold text-[#94a3b8]">
                  Required
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Suncoast Electronic Beat 2026"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896] transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-sm text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896]"
                    >
                      {Object.entries(EVENT_TYPE_TEMPLATES).map(([key, tpl]) => (
                        <option key={key} value={key}>
                          {tpl.badge}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Event Format
                    </label>
                    <select
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-sm text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896]"
                    >
                      <option value="IN_PERSON">In-Person Venue</option>
                      <option value="ONLINE">Online / Livestream</option>
                      <option value="HYBRID">Hybrid (Venue + Stream)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Organizer Brand
                    </label>
                    <input
                      type="text"
                      value={user?.name || "man events"}
                      readOnly
                      className="w-full h-11 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f1f5f9] text-sm text-[#64748b] cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">
                    About this Event
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Share what makes this experience special, lineup highlights, or schedule details..."
                    className="w-full p-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896] transition-all resize-y"
                  />
                </div>

                {/* Upload Cover Image */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-[#334155]">
                    Event Cover Image
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="h-40 rounded-xl border-2 border-dashed border-[#cbd5e1] hover:border-[#00C896] bg-[#f8fafc] flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-colors group">
                      <UploadCloud className="w-7 h-7 text-[#94a3b8] group-hover:text-[#00C896] transition-colors" />
                      <span className="font-bold text-xs text-[#0f172a] mt-2">
                        Click to upload banner image
                      </span>
                      <span className="text-[11px] text-[#64748b] mt-0.5">
                        PNG, JPG, WebP (16:9 recommended, max 5MB)
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileUpload}
                        className="hidden"
                      />
                    </label>

                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold text-[#64748b] flex items-center gap-1">
                        <ImageIcon className="w-3.5 h-3.5" />
                        Or pick a curated sample cover:
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {CURATED_SAMPLE_IMAGES.map((img) => (
                          <button
                            key={img.url}
                            type="button"
                            onClick={() => setCoverImage(img.url)}
                            className={`relative h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                              coverImage === img.url
                                ? "border-[#00C896] ring-2 ring-[#00C896]/20"
                                : "border-[#e2e8f0] hover:border-[#cbd5e1]"
                            }`}
                            title={img.label}
                          >
                            <img
                              src={img.url}
                              alt={img.label}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. DATE, TIME & VENUE */}
            <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-5">
              <div className="flex items-center gap-2.5 border-b border-[#f1f5f9] pb-3">
                <span className="w-6 h-6 rounded-lg bg-[#00C896]/15 text-[#008A66] font-bold text-xs flex items-center justify-center">
                  2
                </span>
                <h2 className="font-display font-bold text-base sm:text-lg text-[#0f172a]">
                  Date, Time &amp; Venue
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">
                    Start Date &amp; Time
                  </label>
                  <input
                    type="datetime-local"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-sm text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">
                    End Date &amp; Time
                  </label>
                  <input
                    type="datetime-local"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-sm text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896]"
                  />
                </div>
              </div>

              {format !== "ONLINE" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Venue Name *
                    </label>
                    <input
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder="e.g. GMR Arena Grounds, Beach Road"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Visakhapatnam, India"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896]"
                    />
                  </div>
                </div>
              )}

              {(format === "ONLINE" || format === "HYBRID") && (
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">
                    Livestream / Meeting URL
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="url"
                      value={streamUrl}
                      onChange={(e) => setStreamUrl(e.target.value)}
                      placeholder="https://stream.passqo.co/live/..."
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-sm text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896]"
                    />
                  </div>
                </div>
              )}
            </section>

            {/* 3. TICKET TIERS & CAPACITY */}
            <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f1f5f9] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-[#00C896]/15 text-[#008A66] font-bold text-xs flex items-center justify-center">
                    3
                  </span>
                  <h2 className="font-display font-bold text-base sm:text-lg text-[#0f172a]">
                    Ticket Tiers &amp; Capacity
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={addTier}
                  className="h-8 px-3 rounded-lg bg-[#00C896]/10 hover:bg-[#00C896]/20 text-[#008A66] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Ticket Tier</span>
                </button>
              </div>

              <div className="space-y-3">
                {tiers.map((tier, idx) => (
                  <div
                    key={tier.id}
                    className="p-4 rounded-xl border border-[#e2e8f0] bg-[#f8fafc]/70 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                        Tier {idx + 1}
                      </span>
                      <div className="flex items-center gap-3">
                        <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={tier.isFree}
                            onChange={(e) =>
                              updateTier(tier.id, "isFree", e.target.checked)
                            }
                            className="rounded border-[#cbd5e1] text-[#00C896] focus:ring-[#00C896]"
                          />
                          <span>Free Ticket</span>
                        </label>
                        {tiers.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeTier(tier.id)}
                            className="p-1 rounded-lg text-[#94a3b8] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Remove Tier"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-6">
                        <label className="block text-[11px] font-bold text-[#64748b] mb-1">
                          Tier Name *
                        </label>
                        <input
                          type="text"
                          value={tier.name}
                          onChange={(e) =>
                            updateTier(tier.id, "name", e.target.value)
                          }
                          placeholder="e.g. General Admission"
                          className="w-full h-10 px-3 rounded-lg border border-[#e2e8f0] bg-white text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-bold text-[#64748b] mb-1">
                          Price (€)
                        </label>
                        <input
                          type="number"
                          min="0"
                          disabled={tier.isFree}
                          value={tier.isFree ? "0" : tier.price}
                          onChange={(e) =>
                            updateTier(tier.id, "price", e.target.value)
                          }
                          className="w-full h-10 px-3 rounded-lg border border-[#e2e8f0] bg-white disabled:bg-[#f1f5f9] text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-bold text-[#64748b] mb-1">
                          Total Qty
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={tier.quantity}
                          onChange={(e) =>
                            updateTier(tier.id, "quantity", e.target.value)
                          }
                          className="w-full h-10 px-3 rounded-lg border border-[#e2e8f0] bg-white text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. VISIBILITY & EVENT SETTINGS */}
            <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#f1f5f9] pb-3">
                <span className="w-6 h-6 rounded-lg bg-[#00C896]/15 text-[#008A66] font-bold text-xs flex items-center justify-center">
                  4
                </span>
                <h2 className="font-display font-bold text-base sm:text-lg text-[#0f172a]">
                  Visibility &amp; Attendee Preferences
                </h2>
              </div>

              <div className="divide-y divide-[#f1f5f9]">
                {[
                  {
                    label: "Private Event (Invite-Only Link)",
                    desc: "Hide from Passqo search and Discover; accessible only via direct link.",
                    checked: isPrivate,
                    onChange: setIsPrivate,
                  },
                  {
                    label: "Show Public Guest List",
                    desc: "Display attendee names on the event page to build social proof.",
                    checked: publicGuestlist,
                    onChange: setPublicGuestlist,
                  },
                  {
                    label: "Collect Post-Event Feedback",
                    desc: "Automatically send a satisfaction survey 2 hours after the event ends.",
                    checked: collectFeedback,
                    onChange: setCollectFeedback,
                  },
                ].map((opt) => (
                  <div
                    key={opt.label}
                    className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0f172a]">
                        {opt.label}
                      </p>
                      <p className="text-xs text-[#64748b] mt-0.5">
                        {opt.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => opt.onChange(!opt.checked)}
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors flex-shrink-0 cursor-pointer ${
                        opt.checked ? "bg-[#00C896]" : "bg-[#cbd5e1]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                          opt.checked ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT 4 COLS: STICKY LIVE PREVIEW & READINESS */}
          <aside className="xl:col-span-4 space-y-5 xl:sticky xl:top-24">
            {/* Live Card Preview */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#64748b] flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-[#00C896]" />
                  Live Card Preview
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#00C896]/12 text-[#008A66]">
                  {isPrivate ? "Private" : "Public"}
                </span>
              </div>

              <div className="rounded-xl border border-[#e2e8f0] overflow-hidden bg-white">
                <div className="h-44 w-full bg-slate-100 relative overflow-hidden">
                  {coverImage ? (
                    <img
                      src={coverImage}
                      alt="Event Cover Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#94a3b8]">
                      No cover selected
                    </div>
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[10px] font-bold text-[#0f172a] shadow-xs">
                    {EVENT_TYPE_TEMPLATES[category]?.badge || "Event"}
                  </span>
                </div>

                <div className="p-4 space-y-2.5">
                  <h3 className="font-display font-bold text-base text-[#0f172a] line-clamp-2">
                    {title.trim() || "Your Event Title"}
                  </h3>
                  <div className="space-y-1 text-xs text-[#64748b]">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#94a3b8]" />
                      <span>
                        {startDate
                          ? new Date(startDate).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "Date TBA"}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#94a3b8]" />
                      <span className="truncate">
                        {format === "ONLINE"
                          ? "Online Livestream"
                          : [venue.trim() || "Venue TBA", city.trim()]
                              .filter(Boolean)
                              .join(", ")}
                      </span>
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#f1f5f9] flex items-center justify-between text-xs">
                    <span className="font-bold text-[#0f172a]">
                      {lowestPrice === 0
                        ? "Free Entry"
                        : `From €${(lowestPrice || 0).toFixed(2)}`}
                    </span>
                    <span className="text-[#64748b] font-semibold flex items-center gap-1">
                      <Ticket className="w-3.5 h-3.5 text-[#00C896]" />
                      {totalCapacity} capacity
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Publish Readiness Checklist */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-xs space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-sm text-[#0f172a] flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#00C896]" />
                  Publish Readiness
                </h3>
                <span className="text-xs font-bold text-[#008A66]">
                  {readyCount}/{readiness.length}
                </span>
              </div>

              <div className="w-full h-1.5 rounded-full bg-[#f1f5f9] overflow-hidden">
                <div
                  className="h-full bg-[#00C896] transition-all duration-300"
                  style={{ width: `${(readyCount / readiness.length) * 100}%` }}
                />
              </div>

              <ul className="space-y-2 pt-1">
                {readiness.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-2 text-xs font-medium"
                  >
                    <CheckCircle2
                      className={`w-4 h-4 flex-shrink-0 ${
                        item.done ? "text-[#00C896]" : "text-[#cbd5e1]"
                      }`}
                    />
                    <span
                      className={
                        item.done ? "text-[#0f172a]" : "text-[#94a3b8]"
                      }
                    >
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleSave(false)}
                  className="w-full h-10 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Publish Event Live
                </button>
                <button
                  type="button"
                  onClick={() => handleSave(true)}
                  className="w-full h-10 rounded-xl bg-white border border-[#e2e8f0] hover:border-[#0f172a] text-[#0f172a] text-xs font-bold transition-colors cursor-pointer"
                >
                  Save as Draft
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default OrganizerCreateEventPage;
