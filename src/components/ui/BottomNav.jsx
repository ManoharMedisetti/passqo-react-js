import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Home, Search, Ticket, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useSearchModal } from "@/context/SearchContext";
import { useAuthModal } from "@/context/AuthContext";
import { getUser } from "@/lib/auth/storage";

export function BottomNav() {
  const location = useLocation();
  const pathname = location.pathname;
  const { openSearch, isOpen } = useSearchModal();
  const { isOpen: isAuthOpen, openAuth } = useAuthModal();

  // Hide bottom navbar completely when auth or search modal is open
  if (isAuthOpen || isOpen) return null;

  const isHomeActive = pathname === "/" && !isOpen;
  const isSearchActive = isOpen;
  const isTicketsActive = pathname === "/tickets";
  const [currentUser, setCurrentUser] = useState(() => getUser());

  useEffect(() => {
    const handleAuthChange = () => {
      setCurrentUser(getUser());
    };
    window.addEventListener("passqo-auth-changed", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);
    return () => {
      window.removeEventListener("passqo-auth-changed", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  const isOrganizer = Boolean(
    currentUser && (
      currentUser.role === "ORGANIZER" ||
      currentUser.role === "ORGANISER" ||
      currentUser.isOrganizer === true ||
      (typeof window !== "undefined" && (
        localStorage.getItem("passqo_is_organizer") === "true" ||
        localStorage.getItem("passqo_is_organiser") === "true" ||
        localStorage.getItem("isOrganizer") === "true"
      ))
    )
  );

  const handleCreateEventClick = (e) => {
    const user = getUser();
    if (!user) {
      e.preventDefault();
      openAuth("signin", { isOrganizer: true, redirectUrl: "/organizer" });
    }
  };

  return (
    <motion.div
      id="bottom-nav-bar"
      initial={{ y: 70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="fixed bottom-4 sm:bottom-6 inset-x-0 z-[90] flex items-center justify-center gap-2.5 sm:gap-3.5 px-3 sm:px-4 pointer-events-none lg:hidden select-none pb-[env(safe-area-inset-bottom)]"
    >
      {/* ── PILL 1: Navigation Glass Capsule (Comfortable wide width) ── */}
      <nav
        aria-label="Bottom Navigation"
        className="
          pointer-events-auto flex items-center justify-between
          h-[52px] sm:h-[56px] w-full max-w-[250px] xs:max-w-[270px] sm:max-w-[310px] p-1.5
          bg-white/90 hover:bg-white/95
          backdrop-blur-2xl backdrop-saturate-180
          border border-white/80 rounded-full
          shadow-[0_8px_30px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(255,255,255,0.8)]
        "
      >
        {/* Home */}
        <Link
          to="/"
          className={`
            relative h-full flex-1 flex flex-col items-center justify-center gap-0.5 rounded-full transition-all duration-200 active:scale-95
            ${isHomeActive
              ? "bg-gradient-to-r from-[#FF4E7A] to-[#E11D48] text-white font-bold shadow-[0_2px_10px_rgba(225,29,72,0.3)]"
              : "text-[#4A4A58] hover:text-[#1B1B23] font-medium hover:bg-black/[0.03]"
            }
          `}
        >
          <Home className="w-4 h-4 sm:w-[18px] sm:h-[18px] flex-shrink-0" fill={isHomeActive ? "currentColor" : "none"} />
          <span className="text-[9.5px] sm:text-[10.5px] font-semibold leading-none tracking-tight">Home</span>
        </Link>

        {/* Search */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.90 }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 450, damping: 25 }}
          onClick={() => openSearch()}
          className={`
            relative h-full flex-1 flex flex-col items-center justify-center gap-0.5 rounded-full transition-colors duration-200 focus:outline-none cursor-pointer
            ${isSearchActive
              ? "bg-gradient-to-r from-[#FF4E7A] to-[#E11D48] text-white font-bold shadow-[0_2px_10px_rgba(225,29,72,0.3)]"
              : "text-[#4A4A58] hover:text-[#1B1B23] font-medium hover:bg-black/[0.03]"
            }
          `}
        >
          <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px] flex-shrink-0 stroke-[2.2]" />
          <span className="text-[9.5px] sm:text-[10.5px] font-semibold leading-none tracking-tight">Search</span>
        </motion.button>

        {/* My Passes */}
        <Link
          to="/tickets"
          className={`
            relative h-full flex-1 flex flex-col items-center justify-center gap-0.5 rounded-full transition-all duration-200 active:scale-95
            ${isTicketsActive
              ? "bg-gradient-to-r from-[#FF4E7A] to-[#E11D48] text-white font-bold shadow-[0_2px_10px_rgba(225,29,72,0.3)]"
              : "text-[#4A4A58] hover:text-[#1B1B23] font-medium hover:bg-black/[0.03]"
            }
          `}
        >
          <Ticket className="w-4 h-4 sm:w-[18px] sm:h-[18px] flex-shrink-0" fill={isTicketsActive ? "currentColor" : "none"} />
          <span className="text-[9.5px] sm:text-[10.5px] font-semibold leading-none tracking-tight whitespace-nowrap">Passes</span>
        </Link>
      </nav>

      {/* ── PILL 2: Action Button (Hidden on screens < 400px for Attendee 'Become an organizer', < 370px for Organiser 'Create Event') ── */}
      <motion.div
        whileTap={{ scale: 0.94 }}
        whileHover={{ scale: 1.02 }}
        className={`pointer-events-auto flex-shrink-0 ${
          isOrganizer ? "hidden min-[370px]:block" : "hidden min-[400px]:block"
        }`}
      >
        <Link
          to={isOrganizer ? "/organizer/events/new" : "/organizer"}
          onClick={handleCreateEventClick}
          className="
            h-[52px] sm:h-[56px] px-3.5 sm:px-4.5 flex items-center justify-center gap-1.5
            bg-gradient-to-r from-[#FF4E7A] to-[#E11D48] hover:brightness-105 active:scale-95
            text-white font-label font-bold text-[11.5px] sm:text-xs tracking-tight
            rounded-full shadow-[0_6px_20px_rgba(255,78,122,0.35),inset_0_1px_2px_rgba(255,255,255,0.4)]
            border border-white/25
            transition-all duration-200 whitespace-nowrap
          "
        >
          <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.8]" />
          <span>{isOrganizer ? "Create Event" : "Become an organizer"}</span>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default BottomNav;

