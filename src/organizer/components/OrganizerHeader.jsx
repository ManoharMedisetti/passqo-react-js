import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Bell, Menu, ChevronDown, User as UserIcon, Settings, LogOut, Plus, X, CheckCheck } from "lucide-react";

export function OrganizerHeader({
  title = "Dashboard",
  subtitle,
  onOpenMobileSidebar,
  searchQuery,
  onSearchChange,
  onCreateEventClick,
  showCreateButton = true,
  user,
}) {
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [unreadNotifs, setUnreadNotifs] = useState(true);
  const [localSearch, setLocalSearch] = useState("");
  const headerRef = useRef(null);

  const effectiveSearch = onSearchChange ? (searchQuery ?? "") : localSearch;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
        setIsNotifOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsUserMenuOpen(false);
        setIsNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSearchInput = (val) => {
    if (onSearchChange) {
      onSearchChange(val);
    } else {
      setLocalSearch(val);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!onSearchChange && localSearch.trim()) {
      navigate(`/organizer/events?q=${encodeURIComponent(localSearch.trim())}`);
    }
  };

  const handleCreate = () => {
    if (onCreateEventClick) {
      onCreateEventClick();
    } else {
      navigate("/organizer/create-event");
    }
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 right-0 z-40 flex items-center justify-between border-b border-[#e2e8f0] bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3 xl:w-[calc(100%-256px)] w-full select-none transition-all"
    >
      {/* Left: Mobile Toggle + Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="xl:hidden p-2 rounded-lg bg-gray-50 border border-[#e2e8f0] text-[#475569] hover:bg-gray-100 cursor-pointer"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile Top-Left Logo */}
        <Link to="/organizer" className="xl:hidden flex items-center flex-shrink-0">
          <img
            src="/images/Logos/navbar%20logo.png"
            alt="Passqo"
            className="h-7 w-auto object-contain"
          />
        </Link>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-[#0f172a] text-base sm:text-xl font-bold tracking-tight truncate">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="hidden sm:block text-[11px] text-[#64748b] truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right: Search, Quick Create, Notifications, User Avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search input with clear button */}
        <form onSubmit={handleSearchSubmit} className="relative hidden md:block w-48 lg:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none" />
          <input
            type="text"
            value={effectiveSearch}
            onChange={(e) => handleSearchInput(e.target.value)}
            placeholder={onSearchChange ? "Filter this view..." : "Search events..."}
            aria-label={onSearchChange ? "Filter this view" : "Search events"}
            className="w-full h-9 pl-9 pr-8 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-xs sm:text-sm text-[#0f172a] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#00C896]/20 focus:border-[#00C896] transition-all"
          />
          {effectiveSearch && (
            <button
              type="button"
              onClick={() => handleSearchInput("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0f172a] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </form>

        {/* Quick Create Event CTA */}
        {showCreateButton && (
          <button
            type="button"
            onClick={handleCreate}
            className="hidden sm:inline-flex h-9 px-3.5 rounded-lg bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>New Event</span>
          </button>
        )}

        {/* Notification with Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              setIsUserMenuOpen(false);
            }}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center text-[#64748b] hover:bg-gray-100 hover:text-[#0f172a] transition-colors cursor-pointer"
            title="Notifications"
            aria-label="Notifications"
            aria-expanded={isNotifOpen}
          >
            <Bell className="w-5 h-5" />
            {unreadNotifs && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 top-12 w-72 bg-white rounded-xl border border-[#e2e8f0] shadow-xl p-3 z-50 space-y-2 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-2 border-b border-[#e2e8f0]">
                <span className="font-bold text-xs text-[#0f172a]">Notifications</span>
                <button
                  type="button"
                  onClick={() => setUnreadNotifs(false)}
                  className="text-[11px] font-semibold text-[#00A87D] hover:text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>{unreadNotifs ? "Mark all read" : "All read"}</span>
                </button>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto text-xs">
                <Link
                  to="/organizer/tickets"
                  onClick={() => setIsNotifOpen(false)}
                  className={`block p-2 rounded-lg border transition-colors ${
                    unreadNotifs ? "bg-emerald-50/40 border-emerald-100" : "bg-gray-50 border-gray-100"
                  } hover:bg-gray-100`}
                >
                  <p className="font-semibold text-[#0f172a]">2 VIP tickets booked</p>
                  <p className="text-[10px] text-[#94a3b8]">Suncoast Electronic Beat • 2m ago</p>
                </Link>
                <Link
                  to="/organizer/analytics"
                  onClick={() => setIsNotifOpen(false)}
                  className={`block p-2 rounded-lg border transition-colors ${
                    unreadNotifs ? "bg-emerald-50/40 border-emerald-100" : "bg-gray-50 border-gray-100"
                  } hover:bg-gray-100`}
                >
                  <p className="font-semibold text-[#0f172a]">Payout batch completed</p>
                  <p className="text-[10px] text-[#94a3b8]">€2,150 transferred • 1h ago</p>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar with Caret & Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsUserMenuOpen(!isUserMenuOpen);
              setIsNotifOpen(false);
            }}
            aria-label="Account menu"
            aria-expanded={isUserMenuOpen}
            className="flex items-center gap-2 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden bg-[#00C896]/15 border border-[#00C896]/30 flex items-center justify-center flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                alt={user?.name || "Organiser"}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <ChevronDown className="w-4 h-4 text-[#64748b]" />
          </button>

          {isUserMenuOpen && (
            <div className="absolute right-0 top-12 w-44 bg-white rounded-xl border border-[#e2e8f0] shadow-xl p-1.5 z-50 space-y-1 animate-in fade-in zoom-in-95">
              <Link
                to="/organizer/profile"
                onClick={() => setIsUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#0f172a] hover:bg-gray-100 transition-colors"
              >
                <UserIcon className="w-4 h-4 text-[#64748b]" />
                <span>Profile</span>
              </Link>
              <Link
                to="/organizer/settings"
                onClick={() => setIsUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#0f172a] hover:bg-gray-100 transition-colors"
              >
                <Settings className="w-4 h-4 text-[#64748b]" />
                <span>Settings</span>
              </Link>
              <div className="border-t border-[#e2e8f0] my-1" />
              <Link
                to="/"
                onClick={() => setIsUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-4 h-4 text-red-500" />
                <span>Exit Portal</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default OrganizerHeader;
