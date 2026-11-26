import { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import {
  X,
  MapPin,
  Calendar,
  Clock,
  Ticket as TicketIcon,
  Copy,
  Check,
  Download,
  Share2,
  Sparkles,
  ShieldCheck,
  Radio,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { MicroSlats } from "@/components/ui/MicroSlats";

export function TicketModal({ isOpen, onClose, ticket }) {
  const [copied, setCopied] = useState(false);
  const [currentPassIndex, setCurrentPassIndex] = useState(0);
  const [showMoreDetails, setShowMoreDetails] = useState(false);

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  // Calculate individual passes when multiple tickets are booked
  const passCount = Math.max(1, ticket?.ticketsCount || ticket?.attendees?.length || 1);
  const passes = useMemo(() => {
    if (!ticket) return [];
    return Array.from({ length: passCount }, (_, i) => {
      const attendee = ticket.attendees?.[i];
      const baseCode = ticket.ticketCode || "PSQ-524401";
      const code = attendee?.code || (passCount > 1 ? `${baseCode}-${String(i + 1).padStart(2, "0")}` : baseCode);
      const holder = attendee?.name || (i === 0 ? ticket.holder : `Guest ${i + 1}`);
      const tier = attendee?.tier || ticket.tier || "General Admission";
      const gate = ticket.gate || "Gate 1 • Main Entrance";
      return {
        index: i,
        code,
        holder,
        tier,
        gate,
      };
    });
  }, [ticket, passCount]);

  const currentPass = passes[currentPassIndex] || passes[0] || {};

  useEffect(() => {
    if (!isOpen) return;

    setCurrentPassIndex(0);
    setShowMoreDetails(false);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && passCount > 1) {
        setCurrentPassIndex((prev) => (prev > 0 ? prev - 1 : passCount - 1));
      }
      if (e.key === "ArrowRight" && passCount > 1) {
        setCurrentPassIndex((prev) => (prev < passCount - 1 ? prev + 1 : 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const origBody = document.body.style.overflow;
    const origHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = origBody;
      document.documentElement.style.overflow = origHtml;
    };
  }, [isOpen, onClose, passCount, ticket]);

  if (!isOpen || !ticket) return null;

  const handleCopyCode = (codeToCopy) => {
    const text = codeToCopy || currentPass.code || ticket.ticketCode;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Swipe gesture handlers for mobile
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const onTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const onTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45 && passCount > 1) {
      // Swiped Left -> Next pass
      setCurrentPassIndex((prev) => (prev < passCount - 1 ? prev + 1 : 0));
    } else if (diff < -45 && passCount > 1) {
      // Swiped Right -> Previous pass
      setCurrentPassIndex((prev) => (prev > 0 ? prev - 1 : passCount - 1));
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const ticketCode = currentPass.code || ticket.ticketCode || "PSQ-524401";

  return createPortal(
    <div className="fixed inset-0 z-[100000] flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#2C2738]/40 backdrop-blur-md z-[100001] transition-opacity"
        aria-hidden="true"
      />

      {/* Ticket Container */}
      <div
        className="relative z-[100002] w-full max-w-sm sm:max-w-md md:max-w-3xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-[#EDE8E1] flex flex-col justify-between overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ticket-title"
      >
        {/* Top Header Bar: Living MicroSlats Animation in PassQo Brand Pink */}
        <div className="relative h-14 sm:h-16 w-full overflow-hidden flex items-center justify-between px-4 sm:px-6 flex-shrink-0 bg-gradient-to-r from-[#FFF0F4] via-[#FFE5ED] to-[#FFF0F4] border-b border-[#FFD5E0]">
          {/* MicroSlats WebGL Living Wave Canvas */}
          <div className="absolute inset-0 pointer-events-auto opacity-75">
            <MicroSlats
              preset="swell"
              color="#FF4E7A"
              glintColor="#FFFFFF"
              backgroundColor="transparent"
              slatWidth={7}
              slatHeight={22}
              gap={3}
              roundness={0.8}
              interactive={true}
              speed={0.65}
              cursorStrength={1.5}
              cursorSize={55}
              trail={1.3}
              intro={true}
            />
          </div>

          {/* Clean Glass Verified Tag */}
          <div className="relative z-10 flex items-center gap-2 pointer-events-none">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/80 shadow-[0_2px_8px_rgba(255,78,122,0.12)]">
              <span className="w-2 h-2 rounded-full bg-[#00C896] animate-pulse shadow-[0_0_8px_rgba(0,200,150,0.6)]" />
              <span className="font-display font-extrabold text-[11px] sm:text-xs uppercase tracking-wider text-[#2C2738]">
                PassQO Verified E-Ticket
              </span>
            </span>
          </div>

          {/* Frosted Glass Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="relative z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#2C2738] hover:text-[#FF4E7A] flex items-center justify-center transition-all shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-md cursor-pointer border border-white/80 active:scale-95"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── MULTIPLE PASSES NAVIGATION HEADER (When tickets >= 2) ── */}
        {passCount > 1 && (
          <div className="px-4 py-2 bg-gradient-to-r from-pink-50/70 via-white to-pink-50/70 border-b border-[#EDE8E1] flex items-center justify-between gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => setCurrentPassIndex((prev) => (prev > 0 ? prev - 1 : passCount - 1))}
              className="w-8 h-8 rounded-full bg-white hover:bg-neutral-50 shadow-xs border border-black/8 flex items-center justify-center text-[#1B1B23] active:scale-95 transition-all cursor-pointer"
              aria-label="Previous pass"
              title="Previous pass"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-center">
              <span className="text-xs font-bold text-[#FF4E7A] bg-white px-3 py-1 rounded-full border border-[#FF4E7A]/20 shadow-2xs">
                Pass {currentPassIndex + 1} of {passCount}
              </span>
              <span className="text-xs font-bold text-[#1B1B23] truncate max-w-[140px] sm:max-w-none">
                · {currentPass.holder}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setCurrentPassIndex((prev) => (prev < passCount - 1 ? prev + 1 : 0))}
              className="w-8 h-8 rounded-full bg-white hover:bg-neutral-50 shadow-xs border border-black/8 flex items-center justify-center text-[#1B1B23] active:scale-95 transition-all cursor-pointer"
              aria-label="Next pass"
              title="Next pass"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Scrollable Ticket Body:
            Mobile: QR Code & Ticket Name on TOP, Important Info, then "View more" toggle
            Wider screens (md): Side-by-side (Details on Left, QR on Right) */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="flex-1 overflow-y-auto"
        >
          {/* ════════════════════════════════════════════════════════════════ */}
          {/* MOBILE VIEW (< md): QR & TICKET NAME ON TOP, SWIPEABLE, VIEW MORE */}
          {/* ════════════════════════════════════════════════════════════════ */}
          <div className="md:hidden p-4 sm:p-5 flex flex-col space-y-4">
            {/* 1. Ticket Name & Tier On Top */}
            <div className="text-center space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FF4E7A]/10 text-[#FF4E7A] text-[11px] font-extrabold uppercase tracking-wide">
                <Sparkles className="w-3 h-3" />
                <span>{currentPass.tier || ticket.tier || "General Admission"}</span>
              </div>
              <h2
                id="ticket-title-mobile"
                className="font-display font-extrabold text-base text-[#2C2738] leading-snug line-clamp-2"
              >
                {ticket.title}
              </h2>
              <p className="text-xs font-bold text-[#1B1B23]">
                Holder: <span className="text-[#FF4E7A]">{currentPass.holder}</span>
              </p>
            </div>

            {/* 2. QR Code Right on Top (Instant entrance scan) */}
            <div className="bg-[#FBF9F6] rounded-2xl p-4 border border-[#EDE8E1] flex flex-col items-center justify-center text-center space-y-3">
              <div className="relative p-3 bg-white rounded-2xl shadow-sm border border-[#EDE8E1] flex items-center justify-center">
                {/* High-Res QR Code Vector */}
                <svg
                  className="w-44 h-44 xs:w-48 xs:h-48 text-[#2C2738]"
                  viewBox="0 0 140 140"
                  fill="currentColor"
                >
                  <rect width="140" height="140" fill="white" />
                  <rect x="10" y="10" width="34" height="34" rx="4" />
                  <rect x="15" y="15" width="24" height="24" fill="white" rx="2" />
                  <rect x="20" y="20" width="14" height="14" rx="2" />
                  <rect x="96" y="10" width="34" height="34" rx="4" />
                  <rect x="101" y="15" width="24" height="24" fill="white" rx="2" />
                  <rect x="106" y="20" width="14" height="14" rx="2" />
                  <rect x="10" y="96" width="34" height="34" rx="4" />
                  <rect x="15" y="101" width="24" height="24" fill="white" rx="2" />
                  <rect x="20" y="106" width="14" height="14" rx="2" />
                  <rect x="52" y="12" width="6" height="6" />
                  <rect x="64" y="12" width="6" height="12" />
                  <rect x="76" y="12" width="12" height="6" />
                  <rect x="52" y="24" width="18" height="6" />
                  <rect x="76" y="24" width="6" height="12" />
                  <rect x="88" y="24" width="6" height="6" />
                  <rect x="12" y="52" width="6" height="18" />
                  <rect x="24" y="52" width="12" height="6" />
                  <rect x="24" y="64" width="6" height="12" />
                  <rect x="36" y="52" width="6" height="6" />
                  <rect x="36" y="64" width="18" height="6" />
                  <rect x="52" y="52" width="12" height="12" />
                  <rect x="70" y="52" width="6" height="24" />
                  <rect x="82" y="52" width="18" height="6" />
                  <rect x="106" y="52" width="24" height="6" />
                  <rect x="118" y="64" width="12" height="6" />
                  <rect x="52" y="70" width="6" height="6" />
                  <rect x="64" y="70" width="12" height="6" />
                  <rect x="82" y="64" width="6" height="18" />
                  <rect x="94" y="64" width="18" height="6" />
                  <rect x="106" y="76" width="12" height="12" />
                  <rect x="52" y="82" width="18" height="6" />
                  <rect x="52" y="94" width="6" height="18" />
                  <rect x="64" y="94" width="12" height="6" />
                  <rect x="82" y="88" width="18" height="6" />
                  <rect x="76" y="100" width="12" height="12" />
                  <rect x="64" y="106" width="6" height="18" />
                  <rect x="52" y="118" width="18" height="12" />
                  <rect x="76" y="118" width="6" height="12" />
                  <rect x="88" y="100" width="6" height="24" />
                  <rect x="100" y="94" width="12" height="6" />
                  <rect x="118" y="94" width="12" height="12" />
                  <rect x="100" y="106" width="6" height="18" />
                  <rect x="112" y="112" width="18" height="18" />
                  <rect x="58" y="58" width="24" height="24" rx="6" fill="#FF4E7A" />
                  <circle cx="70" cy="70" r="5" fill="white" />
                </svg>

                <div className="absolute -bottom-2.5 px-3 py-0.5 rounded-full bg-[#FF4E7A] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Scan for Entry</span>
                </div>
              </div>

              {/* Reference code pill */}
              <div className="flex items-center justify-center gap-2 pt-1">
                <span className="font-mono font-black text-xs text-[#2C2738] tracking-wider bg-white px-3 py-1 rounded-lg border border-[#EDE8E1] shadow-2xs">
                  {ticketCode}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyCode(ticketCode)}
                  className="p-1 rounded-lg bg-white border border-[#EDE8E1] text-[#756C84] hover:text-[#FF4E7A] cursor-pointer"
                  title="Copy pass code"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {passCount > 1 && (
                <p className="text-[10px] text-[#8C8599] font-semibold">
                  ← Swipe horizontally to see next pass →
                </p>
              )}
            </div>

            {/* 3. Important Information Grid */}
            <div className="space-y-2 bg-[#FBF9F6] rounded-2xl p-3.5 border border-[#EDE8E1] text-xs">
              <div className="flex items-start gap-2.5 text-[#2C2738]">
                <MapPin className="w-4 h-4 text-[#FF4E7A] flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-bold text-[#2C2738]">Venue</p>
                  <p className="text-[#756C84] font-medium leading-relaxed truncate">
                    {ticket.venue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-[#2C2738] pt-1.5 border-t border-[#EDE8E1]">
                <Calendar className="w-4 h-4 text-[#FF4E7A] flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-bold text-[#2C2738]">Date & Time</p>
                  <p className="text-[#756C84] font-medium">
                    {ticket.date || "Friday, 20 November 2026 • 6:00 PM"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-[#EDE8E1]">
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#8C8599]">Gate</p>
                  <p className="font-bold text-[#2C2738] truncate">{currentPass.gate}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#8C8599]">Pass</p>
                  <p className="font-bold text-[#FF4E7A]">
                    {passCount > 1 ? `#${currentPassIndex + 1} of ${passCount}` : "1 Attendee"}
                  </p>
                </div>
              </div>
            </div>

            {/* 4. "View More" Toggle Button */}
            <div>
              <button
                type="button"
                onClick={() => setShowMoreDetails((prev) => !prev)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#F4EFEB] hover:bg-[#EAE4DC] text-xs font-bold text-[#1B1B23] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{showMoreDetails ? "Hide extra details" : "View more details"}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showMoreDetails ? "rotate-180" : ""}`} />
              </button>

              {showMoreDetails && (
                <div className="mt-2.5 p-3.5 bg-[#FBF9F6] rounded-2xl border border-[#EDE8E1] space-y-2 text-xs text-[#756C84] animate-in fade-in duration-150">
                  <p className="flex items-center justify-between">
                    <span className="font-bold text-[#2C2738]">Security Status:</span>
                    <span className="text-[#00A86B] font-bold">✓ Verified Pass</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span className="font-bold text-[#2C2738]">Verification:</span>
                    <span>PassQO Encrypted QR</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span className="font-bold text-[#2C2738]">Re-entry:</span>
                    <span>Wristband required</span>
                  </p>
                  <p className="text-[11px] text-[#8C8599] pt-1 border-t border-[#EDE8E1]">
                    Present this digital QR pass at turnstiles. Screen brightness should be at 100% for fastest scanning.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ════════════════════════════════════════════════════════════════ */}
          {/* DESKTOP VIEW (>= md): SIDE-BY-SIDE DETAILS & QR PANE            */}
          {/* ════════════════════════════════════════════════════════════════ */}
          <div className="hidden md:flex flex-row items-stretch">
            {/* Left Details Pane */}
            <div className="flex-1 p-6 lg:p-7 flex flex-col justify-between space-y-5">
              {/* Event Head */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-neutral-100 flex-shrink-0 shadow-2xs border border-neutral-200">
                  <img
                    src={ticket.image}
                    alt={ticket.title}
                    onError={(e) => {
                      if (ticket.fallbackImage) e.currentTarget.src = ticket.fallbackImage;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF4E7A]/10 text-[#FF4E7A] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wide mb-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{currentPass.tier || ticket.tier || "Confirmed Pass"}</span>
                  </div>
                  <h2
                    id="ticket-title"
                    className="font-display font-extrabold text-base sm:text-lg text-[#2C2738] leading-snug line-clamp-2"
                  >
                    {ticket.title}
                  </h2>
                  <p className="text-xs text-[#756C84] font-medium mt-0.5">
                    {ticket.meta}
                  </p>
                </div>
              </div>

              {/* Venue & Time Grid */}
              <div className="space-y-2 bg-[#FBF9F6] rounded-2xl p-4 border border-[#EDE8E1] text-xs">
                <div className="flex items-start gap-2.5 text-[#2C2738]">
                  <MapPin className="w-4 h-4 text-[#FF4E7A] flex-shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-bold text-[#2C2738]">Venue & Location</p>
                    <p className="text-[#756C84] font-medium leading-relaxed">
                      {ticket.venue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-[#2C2738] pt-1.5 border-t border-[#EDE8E1]">
                  <Calendar className="w-4 h-4 text-[#FF4E7A] flex-shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-bold text-[#2C2738]">Date & Time</p>
                    <p className="text-[#756C84] font-medium">
                      {ticket.date || "Friday, 20 November 2026 • 6:00 PM"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Pass Metadata Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#FBF9F6] border border-[#EDE8E1]">
                  <p className="text-[10px] uppercase font-bold text-[#8C8599] tracking-wider">
                    Tier / Section
                  </p>
                  <p className="font-extrabold text-[#2C2738] mt-0.5 truncate">
                    {currentPass.tier || ticket.tier || "General Admission"}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#FBF9F6] border border-[#EDE8E1]">
                  <p className="text-[10px] uppercase font-bold text-[#8C8599] tracking-wider">
                    Gate / Access
                  </p>
                  <p className="font-extrabold text-[#2C2738] mt-0.5 truncate">
                    {currentPass.gate || ticket.gate || "Gate 1 • FastTrack"}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#FBF9F6] border border-[#EDE8E1]">
                  <p className="text-[10px] uppercase font-bold text-[#8C8599] tracking-wider">
                    Pass Holder
                  </p>
                  <p className="font-extrabold text-[#2C2738] mt-0.5 truncate">
                    {currentPass.holder || ticket.holder || "John Doe"}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#FBF9F6] border border-[#EDE8E1]">
                  <p className="text-[10px] uppercase font-bold text-[#8C8599] tracking-wider">
                    Pass Number
                  </p>
                  <p className="font-extrabold text-[#FF4E7A] mt-0.5 truncate">
                    {passCount > 1 ? `Pass ${currentPassIndex + 1} of ${passCount}` : "1 Person"}
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop vertical divider */}
            <div className="h-full border-r border-dashed border-[#EDE8E1] relative px-2">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#EDE8E1] shadow-inner" />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#EDE8E1] shadow-inner" />
            </div>

            {/* Right QR Code Pane */}
            <div className="w-80 lg:w-88 p-6 lg:p-7 bg-[#FBF9F6] flex flex-col items-center justify-center text-center space-y-4 flex-shrink-0">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8C8599]">
                Official Entry Pass
              </span>

              {/* QR Code Container with Scan Frame */}
              <div className="relative p-3.5 bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-[#EDE8E1] flex items-center justify-center">
                <svg
                  className="w-48 h-48 md:w-52 md:h-52 text-[#2C2738]"
                  viewBox="0 0 140 140"
                  fill="currentColor"
                >
                  <rect width="140" height="140" fill="white" />
                  <rect x="10" y="10" width="34" height="34" rx="4" />
                  <rect x="15" y="15" width="24" height="24" fill="white" rx="2" />
                  <rect x="20" y="20" width="14" height="14" rx="2" />
                  <rect x="96" y="10" width="34" height="34" rx="4" />
                  <rect x="101" y="15" width="24" height="24" fill="white" rx="2" />
                  <rect x="106" y="20" width="14" height="14" rx="2" />
                  <rect x="10" y="96" width="34" height="34" rx="4" />
                  <rect x="15" y="101" width="24" height="24" fill="white" rx="2" />
                  <rect x="20" y="106" width="14" height="14" rx="2" />
                  <rect x="52" y="12" width="6" height="6" />
                  <rect x="64" y="12" width="6" height="12" />
                  <rect x="76" y="12" width="12" height="6" />
                  <rect x="52" y="24" width="18" height="6" />
                  <rect x="76" y="24" width="6" height="12" />
                  <rect x="88" y="24" width="6" height="6" />
                  <rect x="12" y="52" width="6" height="18" />
                  <rect x="24" y="52" width="12" height="6" />
                  <rect x="24" y="64" width="6" height="12" />
                  <rect x="36" y="52" width="6" height="6" />
                  <rect x="36" y="64" width="18" height="6" />
                  <rect x="52" y="52" width="12" height="12" />
                  <rect x="70" y="52" width="6" height="24" />
                  <rect x="82" y="52" width="18" height="6" />
                  <rect x="106" y="52" width="24" height="6" />
                  <rect x="118" y="64" width="12" height="6" />
                  <rect x="52" y="70" width="6" height="6" />
                  <rect x="64" y="70" width="12" height="6" />
                  <rect x="82" y="64" width="6" height="18" />
                  <rect x="94" y="64" width="18" height="6" />
                  <rect x="106" y="76" width="12" height="12" />
                  <rect x="52" y="82" width="18" height="6" />
                  <rect x="52" y="94" width="6" height="18" />
                  <rect x="64" y="94" width="12" height="6" />
                  <rect x="82" y="88" width="18" height="6" />
                  <rect x="76" y="100" width="12" height="12" />
                  <rect x="64" y="106" width="6" height="18" />
                  <rect x="52" y="118" width="18" height="12" />
                  <rect x="76" y="118" width="6" height="12" />
                  <rect x="88" y="100" width="6" height="24" />
                  <rect x="100" y="94" width="12" height="6" />
                  <rect x="118" y="94" width="12" height="12" />
                  <rect x="100" y="106" width="6" height="18" />
                  <rect x="112" y="112" width="18" height="18" />
                  <rect x="58" y="58" width="24" height="24" rx="6" fill="#FF4E7A" />
                  <circle cx="70" cy="70" r="5" fill="white" />
                </svg>

                <div className="absolute -bottom-2.5 px-3 py-0.5 rounded-full bg-[#FF4E7A] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Scan for Entry</span>
                </div>
              </div>

              {/* Ticket Code with Copy Action */}
              <div className="pt-1">
                <p className="text-[10px] uppercase font-bold text-[#8C8599]">
                  Ticket Reference Code
                </p>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <span className="font-mono font-black text-sm sm:text-base text-[#2C2738] tracking-widest bg-white px-3 py-1 rounded-xl border border-[#EDE8E1] shadow-2xs">
                    {ticketCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(ticketCode)}
                    className="p-1.5 rounded-xl bg-white border border-[#EDE8E1] text-[#756C84] hover:text-[#FF4E7A] hover:border-[#FF4E7A] transition-colors cursor-pointer shadow-2xs"
                    title="Copy code"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-[#756C84] font-medium leading-relaxed max-w-[240px]">
                Present this digital pass at the entrance scanner. Screenshots or printouts are also valid.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Bottom Action Bar */}
        <div className="px-5 sm:px-6 py-3.5 bg-[#FBF9F6] border-t border-[#EDE8E1] flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-1.5 text-xs text-[#756C84] font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#00A86B]" />
            <span>PassQO Encrypted Pass</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#756C84] hover:bg-[#F2EDE6] hover:text-[#2C2738] transition-colors cursor-pointer"
            >
              Close
            </button>

            <button
              type="button"
              onClick={() => handleCopyCode(ticketCode)}
              className="px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF4E7A] hover:bg-[#E03A64] shadow-xs transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default TicketModal;

