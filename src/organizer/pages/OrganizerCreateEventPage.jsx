import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUser } from "@/lib/auth/storage";
import {
  Plus,
  Music,
  Briefcase,
  GraduationCap,
  Utensils,
  Users,
  UploadCloud,
  Ticket,
  Eye,
  Clock,
  Trash2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";
import { CreateEventModal } from "../components/CreateEventModal";

const DRAFT_STORAGE_KEY = "passqo_create_event_draft";

const QUICK_TEMPLATES = [
  {
    category: "MUSIC_ENTERTAINMENT",
    title: "Music & Concerts",
    desc: "Lineup, stage schedule, VIP & General Admission tiers",
    icon: Music,
    accent: "text-[#FF4E7A] bg-[#FFF0F4] border-[#FFD5E0]",
  },
  {
    category: "BUSINESS",
    title: "Business & Conference",
    desc: "Speaker profiles, multi-track agenda & networking",
    icon: Briefcase,
    accent: "text-blue-600 bg-blue-50 border-blue-200",
  },
  {
    category: "EDUCATION",
    title: "Workshop & Class",
    desc: "Curriculum syllabus, host bio & limited seat capacity",
    icon: GraduationCap,
    accent: "text-purple-600 bg-purple-50 border-purple-200",
  },
  {
    category: "FOOD_DRINK",
    title: "Food & Tasting",
    desc: "Tasting menu, dietary options & timed entry slots",
    icon: Utensils,
    accent: "text-amber-600 bg-amber-50 border-amber-200",
  },
  {
    category: "COMMUNITY",
    title: "Community & Meetup",
    desc: "Free or paid RSVP, guest list & check-in QR pass",
    icon: Users,
    accent: "text-[#008A66] bg-emerald-50 border-emerald-200",
  },
];

const FLOW_STEPS = [
  { num: "1", title: "Pick Event Type", desc: "Auto-loads only the fields you need", icon: Sparkles },
  { num: "2", title: "Upload Media & Info", desc: "Drag-drop cover photo, date & venue", icon: UploadCloud },
  { num: "3", title: "Set Tickets & Perks", desc: "Configure tiers, prices & capacity", icon: Ticket },
  { num: "4", title: "Preview & Publish", desc: "Inspect live card & go live instantly", icon: Eye },
];

export function OrganizerCreateEventPage() {
  const navigate = useNavigate();
  const [user] = useState(() => getUser() || { name: "man events", email: "manohar@passqo.com" });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [savedDraft, setSavedDraft] = useState(null);

  const loadDraft = () => {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.name || parsed.selectedCategory || parsed.description)) {
          setSavedDraft(parsed);
          return;
        }
      }
    } catch {
      // ignore
    }
    setSavedDraft(null);
  };

  useEffect(() => {
    loadDraft();
  }, []);

  const handleDiscardDraft = () => {
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
    setSavedDraft(null);
  };

  const handleOpenWithTemplate = (category = "") => {
    setSelectedTemplate(category);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="create-event"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onCreateEventClick={() => handleOpenWithTemplate("")}
      />

      <OrganizerHeader
        title="Create & Upload Event"
        subtitle="Build, preview, and publish an event in 4 guided steps"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        onCreateEventClick={() => handleOpenWithTemplate("")}
        showCreateButton={false}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-16 space-y-6 max-w-6xl">
        {/* Hero Action Header */}
        <section className="bg-white rounded-3xl border border-[#EDE8E1] p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#008A66] bg-[#00C896]/10 px-2.5 py-1 rounded-full">
              <UploadCloud className="w-3.5 h-3.5" />
              Event Studio
            </span>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0F172A] tracking-tight">
              Create &amp; Upload a New Event
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Choose a quick-start template below or launch the full wizard. Your progress auto-saves as you go.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/organizer/events")}
              className="h-11 px-4 rounded-xl border border-[#E2E8F0] bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-[#475569] cursor-pointer transition-colors"
            >
              View My Events
            </button>
            <button
              type="button"
              onClick={() => handleOpenWithTemplate("")}
              className="h-11 px-6 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Start Blank Event</span>
            </button>
          </div>
        </section>

        {/* Resume Auto-Saved Draft Banner */}
        {savedDraft && (
          <section className="bg-amber-50/70 rounded-2xl border border-amber-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  Unfinished Draft Saved (Step {savedDraft.step || 1} of 4)
                </p>
                <p className="text-sm font-bold text-[#0F172A] mt-0.5">
                  {savedDraft.name?.trim() || "Untitled Event"}
                </p>
                <p className="text-xs text-[#64748B]">
                  Pick up right where you left off without re-uploading your details.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 self-end sm:self-center">
              <button
                type="button"
                onClick={handleDiscardDraft}
                className="h-9 px-3 rounded-lg border border-amber-300 bg-white hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-xs font-bold text-[#475569] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Discard</span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenWithTemplate("")}
                className="h-9 px-4 rounded-lg bg-[#0F172A] hover:bg-black text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>Resume Draft</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        )}

        {/* 4-Step Flow Overview */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {FLOW_STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="bg-white rounded-2xl border border-[#EDE8E1] p-4 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#008A66] flex-shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#94A3B8]">
                    Step {s.num}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#0F172A]">
                    {s.title}
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Quick-Start Templates */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-[#0F172A]">
                Quick-Start by Event Type
              </h2>
              <p className="text-xs text-[#64748B]">
                Jump straight to details &amp; media upload with recommended features pre-configured
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUICK_TEMPLATES.map((tpl) => {
              const Icon = tpl.icon;
              return (
                <button
                  key={tpl.category}
                  type="button"
                  onClick={() => handleOpenWithTemplate(tpl.category)}
                  className="group bg-white rounded-2xl border border-[#EDE8E1] hover:border-[#00C896] p-5 text-left transition-all shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-md cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 ${tpl.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold text-[#008A66] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1">
                      Use template <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#0F172A]">
                      {tpl.title}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      {tpl.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <CreateEventModal
        isOpen={isModalOpen}
        initialCategory={selectedTemplate}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTemplate("");
          loadDraft();
        }}
        onCreated={() => {
          setIsModalOpen(false);
          setSelectedTemplate("");
          setSavedDraft(null);
          navigate("/organizer/events");
        }}
      />
    </div>
  );
}

export default OrganizerCreateEventPage;
