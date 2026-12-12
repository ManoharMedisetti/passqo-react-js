import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser } from "@/lib/auth/storage";
import { Plus } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";
import { CreateEventModal } from "../components/CreateEventModal";

export function OrganizerCreateEventPage() {
  const navigate = useNavigate();
  const [user] = useState(() => getUser() || { name: "man events", email: "manohar@passqo.com" });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="create-event"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onCreateEventClick={() => setIsModalOpen(true)}
      />

      <OrganizerHeader
        title="Create Event"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        user={user}
      />

      <main className="xl:ml-64 pt-24 px-4 sm:px-6 md:px-8 pb-16 flex flex-col items-center justify-center min-h-[70vh] text-center space-y-4">
        <div className="max-w-md space-y-2">
          <h1 className="font-display font-bold text-xl text-[#0f172a]">
            Create a New Event
          </h1>
          <p className="text-xs sm:text-sm text-[#64748b]">
            Pick an event type template, fill in details, preview your card &amp; full Event Details page, and post in 4 quick steps.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="h-11 px-6 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Open Create Event Wizard</span>
        </button>
      </main>

      <CreateEventModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          navigate("/organizer/events");
        }}
        onCreated={() => {
          setIsModalOpen(false);
          navigate("/organizer/events");
        }}
      />
    </div>
  );
}

export default OrganizerCreateEventPage;
