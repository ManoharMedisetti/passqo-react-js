import { useState } from "react";
import { getUser } from "@/lib/auth/storage";
import { Sliders, CheckCircle2 } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

const DEFAULTS_STORAGE_KEY = "passqo_organizer_event_defaults";

function loadDefaults() {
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

export function OrganizerSettingsPage() {
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const initial = loadDefaults();
  const [privateDefault, setPrivateDefault] = useState(initial.privateDefault);
  const [publicGuestlist, setPublicGuestlist] = useState(initial.publicGuestlist);
  const [collectFeedback, setCollectFeedback] = useState(initial.collectFeedback);

  const handleSave = () => {
    try {
      localStorage.setItem(
        DEFAULTS_STORAGE_KEY,
        JSON.stringify({ privateDefault, publicGuestlist, collectFeedback })
      );
    } catch {}
    setToastMsg("Defaults saved! New events will pre-fill these settings.");
    setTimeout(() => setToastMsg(""), 2500);
  };

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="settings"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Settings"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-12 space-y-6">
        {/* Action Header */}
        <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
              Event Defaults
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b] mt-0.5 max-w-3xl">
              These pre-fill every new event you create. Changing them here doesn't affect events you've already created, and you can still override any of them per-event afterward.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="h-10 px-6 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white font-bold text-xs sm:text-sm shadow-xs transition-all cursor-pointer self-start sm:self-auto"
          >
            Save Defaults
          </button>
        </section>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* DEFAULTS FOR NEW EVENTS */}
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#008A66] pb-3 border-b border-[#f1f5f9]">
            <Sliders className="w-4 h-4" />
            <span>DEFAULTS FOR NEW EVENTS</span>
          </div>

          <div className="divide-y divide-[#f1f5f9]">
            {[
              {
                title: "Private by default",
                desc: "New events start hidden from search and Discover, reachable only via direct link",
                checked: privateDefault,
                onChange: setPrivateDefault,
              },
              {
                title: "Public guest list by default",
                desc: "New events show attendee names publicly unless you turn it off",
                checked: publicGuestlist,
                onChange: setPublicGuestlist,
              },
              {
                title: "Collect feedback by default",
                desc: "New events start with post-event feedback collection turned on",
                checked: collectFeedback,
                onChange: setCollectFeedback,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-4 py-4 first:pt-1 last:pb-1"
              >
                <div className="space-y-0.5 max-w-2xl">
                  <span className="font-display font-bold text-sm text-[#0f172a] block">
                    {item.title}
                  </span>
                  <span className="text-xs text-[#64748b] block">
                    {item.desc}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => item.onChange(!item.checked)}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors flex-shrink-0 cursor-pointer ${
                    item.checked ? "bg-[#00C896]" : "bg-[#cbd5e1]"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      item.checked ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#f1f5f9]">
            <button
              type="button"
              onClick={handleSave}
              className="h-10 px-6 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
            >
              Save Defaults
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrganizerSettingsPage;
