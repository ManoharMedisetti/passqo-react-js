import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus } from "lucide-react";
import { LocationPill } from "./LocationPill";
import { NavUser } from "./NavUser";
import { useSearchModal } from "@/context/SearchContext";
import { useAuthModal } from "@/context/AuthContext";
import { getUser } from "@/lib/auth/storage";

const SEARCH_PROMPTS = [
  "Search events, artists, venues…",
  "Search gigs & concerts in Dublin…",
  "Search comedy, festivals, nightlife…",
  "Search exhibitions & workshops…",
  "Search weekend plans near you…",
];

export function AnimatedSearchPlaceholder({ className = "", textColor = "text-neutral-400" }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SEARCH_PROMPTS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`relative h-5 overflow-hidden flex items-center select-none ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -7 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={`text-xs sm:text-sm font-normal ${textColor} tracking-normal truncate block whitespace-nowrap`}
        >
          {SEARCH_PROMPTS[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function Navbar({ wide = false, compact = false, miniSearch = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => getUser());
  const { openSearch } = useSearchModal();
  const { openAuth } = useAuthModal();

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
    e.preventDefault();
    const user = getUser();
    if (user) {
      if (isOrganizer) {
        navigate("/organizer/events/new");
      } else {
        navigate("/organizer");
      }
    } else {
      openAuth("signin", { isOrganizer: true, redirectUrl: "/organizer" });
    }
  };

  useEffect(() => {
    const updateHeight = () => {
      const el = document.getElementById("main-navbar");
      if (el && el.offsetHeight > 0) {
        document.documentElement.style.setProperty("--navbar-height", `${el.offsetHeight}px`);
      } else {
        document.documentElement.style.setProperty("--navbar-height", "56px");
      }
    };

    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
      updateHeight();
    };

    const el = document.getElementById("main-navbar");
    let ro = null;
    if (el && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => updateHeight());
      ro.observe(el);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateHeight);
    handleScroll();
    updateHeight();

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  // Recalculate navbar height when scrolled state transitions
  useEffect(() => {
    const updateHeight = () => {
      const el = document.getElementById("main-navbar");
      if (el && el.offsetHeight > 0) {
        document.documentElement.style.setProperty("--navbar-height", `${el.offsetHeight}px`);
      }
    };
    updateHeight();
    const t1 = setTimeout(updateHeight, 50);
    const t2 = setTimeout(updateHeight, 150);
    const t3 = setTimeout(updateHeight, 320);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [scrolled]);

  const container = wide ? "max-w-[1216px]" : "max-w-[1120px]";
  const isHeroTransparent = isHome && !scrolled;

  return (
    <div
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-[100] px-3.5 sm:px-4 lg:px-8 transition-all duration-300 scrollbar-hide ${
        isHeroTransparent
          ? "bg-transparent border-b border-transparent shadow-none py-2.5 sm:py-3 lg:py-3.5"
          : compact
          ? "bg-white/80 backdrop-blur-2xl backdrop-saturate-180 border-b border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.04),inset_0_-1px_1px_rgba(255,255,255,0.6)] py-1.5 lg:py-2"
          : "bg-white/65 backdrop-blur-xl backdrop-saturate-180 border-b border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.04)] md:bg-white/80 md:backdrop-blur-2xl md:border-white/60 md:shadow-[0_4px_24px_rgba(0,0,0,0.06),inset_0_-1px_1px_rgba(255,255,255,0.6)] py-1.5 sm:py-2 lg:py-2"
      }`}
    >
      {/* ── 1. DESKTOP & TABLET NAVBAR (>= md): Translucent BG, Lower Height When Scrolled ── */}
      <div className={`hidden md:flex items-center justify-between gap-3 lg:gap-6 ${container} mx-auto transition-all duration-300`}>
        {/* Logo */}
        <Link
          to="/"
          className="flex-shrink-0 flex items-center px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4E7A] rounded-xl"
        >
          <img
            src="/images/Logos/navbar%20logo.png"
            alt="Passqo"
            className={`${
              compact ? "h-6 sm:h-6.5 lg:h-7" : scrolled ? "h-6.5 sm:h-7 lg:h-8" : "h-8 lg:h-9 xl:h-10"
            } w-auto object-contain transition-all duration-300 hover:scale-105 active:scale-95`}
            style={{ maxHeight: "40px", maxWidth: "160px", width: "auto" }}
          />
        </Link>

        {/* Center: Location + Search pill / Small icon */}
        <div className="flex items-center gap-2 lg:gap-2.5 flex-1 max-w-[480px] justify-center min-w-0">
          <div className="flex-shrink-0">
            <LocationPill compact={scrolled || compact} />
          </div>

          {miniSearch || compact ? (
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              onClick={() => openSearch()}
              aria-label="Search"
              title="Search events, artists, venues…"
              className="w-9 h-9 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-black/[0.08] hover:border-black/25 flex items-center justify-center text-[#1B1B23] transition-all cursor-pointer group flex-shrink-0"
            >
              <Search className="w-4 h-4 text-neutral-500 group-hover:text-[#1B1B23] transition-colors" />
            </motion.button>
          ) : (
            <motion.button
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              onClick={() => openSearch()}
              aria-label="Open search popup"
              className="w-full max-w-[280px] lg:max-w-[360px] min-w-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4E7A] rounded-full group"
            >
              <div className={`flex items-center justify-between gap-2.5 rounded-full ${
                scrolled ? "h-9 lg:h-10" : "h-11 lg:h-12"
              } pl-3.5 sm:pl-4 pr-3.5 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-black/[0.08] group-hover:border-black/20 text-[#1B1B23] transition-all duration-300`}>
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <Search className="w-4 h-4 flex-shrink-0 text-neutral-400 group-hover:text-neutral-600 transition-colors" />
                  <AnimatedSearchPlaceholder
                    className="flex-1 min-w-0"
                    textColor="text-neutral-500 font-normal"
                  />
                </div>
              </div>
            </motion.button>
          )}
        </div>

        {/* Right side: Create Event + NavUser (Notification + Profile/Sign In) */}
        <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0 relative z-20">
          {/* Create Event / Become an organizer Button */}
          <button
            type="button"
            onClick={handleCreateEventClick}
            className="hidden md:inline-flex items-center text-sm font-bold text-[#2C2738] hover:text-[#FF4E7A] transition-colors whitespace-nowrap cursor-pointer px-1 py-1 focus:outline-none"
          >
            {isOrganizer ? "Create Event" : "Become an organizer"}
          </button>

          <NavUser scrolled={scrolled || compact} compact={compact} />
        </div>
      </div>

      {/* ── 2. MOBILE NAVBAR (< md) ── */}
      <div className="flex items-center justify-between gap-1.5 sm:gap-2 w-full md:hidden">
        {/* Logo (Shown when > 320px, hidden on <= 320px to prevent crowding) */}
        <Link
          to="/"
          className="hidden min-[321px]:flex flex-shrink-0 items-center px-0.5"
        >
          <img
            src="/images/Logos/navbar%20logo.png"
            alt="Passqo"
            className="h-6 sm:h-7 w-auto max-h-7 max-w-[80px] sm:max-w-[95px] object-contain transition-all duration-300"
            style={{ maxHeight: "26px", maxWidth: "85px", width: "auto" }}
          />
        </Link>

        {/* Location (Left-aligned on <= 320px, centered when logo appears on > 320px) */}
        <div className="flex-shrink-0 min-[321px]:flex-1 min-[321px]:flex min-[321px]:justify-center min-w-0">
          <LocationPill glass={false} compact={true} />
        </div>

        {/* User / Sign In (Right) */}
        <div className="flex-shrink-0 relative z-20">
          <NavUser compact glass={false} scrolled={scrolled} />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
