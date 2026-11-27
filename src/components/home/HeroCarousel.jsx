import { useState, useEffect, useCallback, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Search, Calendar, MapPin, Users, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { categoryLabel } from "@/lib/eventCategories";
import { eventLocationLine } from "@/lib/eventLocation";
import { useSearchModal } from "@/context/SearchContext";
import { AnimatedSearchPlaceholder } from "@/components/ui/Navbar";
import { LocationPill } from "@/components/ui/LocationPill";
import { NavUser } from "@/components/ui/NavUser";

/* ─────────────────────────────────────────────────────────────────
   4 SOFT GRADIENT PRESETS — used ONLY when no image exists
──────────────────────────────────────────────────────────────────── */
const NO_IMAGE_PRESETS = [
  {
    // Blush Rose
    bg: "linear-gradient(135deg, #FFE4EC 0%, #FFC2D4 40%, #FFD6E0 70%, #FFF0F5 100%)",
    blob1: "rgba(255,78,122,0.18)",
    blob2: "rgba(255,182,193,0.25)",
    blob3: "rgba(255,220,230,0.20)",
  },
  {
    // Dusk Purple
    bg: "linear-gradient(135deg, #EDE0FF 0%, #D4B8FF 40%, #C9A8F5 70%, #F5EEFF 100%)",
    blob1: "rgba(123,47,190,0.15)",
    blob2: "rgba(200,160,255,0.22)",
    blob3: "rgba(230,210,255,0.18)",
  },
  {
    // Warm Amber
    bg: "linear-gradient(135deg, #FFF3E0 0%, #FFD59E 40%, #FFBC6A 70%, #FFF8F0 100%)",
    blob1: "rgba(255,107,44,0.18)",
    blob2: "rgba(255,176,32,0.22)",
    blob3: "rgba(255,220,160,0.20)",
  },
  {
    // Seafoam Teal
    bg: "linear-gradient(135deg, #E0FAF4 0%, #A8EDD8 40%, #80DFC0 70%, #F0FBF8 100%)",
    blob1: "rgba(0,200,150,0.18)",
    blob2: "rgba(100,220,190,0.22)",
    blob3: "rgba(180,245,230,0.18)",
  },
];

function pickNoImagePreset(eventId) {
  let h = 0;
  for (let i = 0; i < (eventId || "x").length; i++) {
    h = (h * 31 + (eventId || "x").charCodeAt(i)) >>> 0;
  }
  return NO_IMAGE_PRESETS[h % NO_IMAGE_PRESETS.length];
}

/* ─── helpers ─────────────────────────────────────────────────── */
function heroDate(d, tz) {
  const date = new Date(d);
  const zone = tz || undefined;
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short", timeZone: zone });
  const day = date.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: zone });
  const time = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: zone });
  return `${weekday}, ${day}, ${time}`;
}

function priceLabel(event) {
  if (event.minPrice === 0) return "Free entry";
  const sym = event.timezone?.startsWith("Asia/") ? "₹" : "€";
  return `${sym}${event.minPrice} onwards`;
}

function posterSrc(event) {
  return event.details?.heroImages?.[0] || event.image || event.artist?.image || null;
}

/* ─────────────────────────────────────────────────────────────────
   BACKGROUND LAYER
   • Mobile: Full-bleed image + black 50 fade overlay
   • Desktop: blurred ambient image extending seamlessly into second section
──────────────────────────────────────────────────────────────────── */
function HeroBg({ event, fading }) {
  const src = posterSrc(event) || event.image;
  const preset = pickNoImagePreset(event.id);

  return (
    <>
      {/* ── MOBILE BACKGROUND: Atmospheric blurred image covering navbar & top area, smoothly fading ── */}
      <div className="sm:hidden absolute inset-x-0 -top-20 h-[480px] xs:h-[520px] overflow-hidden pointer-events-none z-0">
        {src ? (
          <>
            <img
              key={`mobile-ambient-bg-${event.id}`}
              src={src}
              alt=""
              aria-hidden="true"
              className={`
                absolute inset-0 w-full h-full object-cover object-center
                scale-125 blur-[54px] saturate-[1.3]
                transition-opacity duration-400
                ${fading ? "opacity-0" : "opacity-35"}
              `}
            />
            {/* Soft gradient fading into page background #F5F0EB */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#F5F0EB]/20 via-[#F5F0EB]/60 to-[#F5F0EB]" />
          </>
        ) : (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{ background: "linear-gradient(180deg, rgba(255,78,122,0.12) 0%, rgba(245,240,235,0.8) 70%, #F5F0EB 100%)" }}
          />
        )}
      </div>

      {/* ── DESKTOP & TABLET: Ambient glow with zero straight lines and smooth cubic feathered corners ── */}
      {src ? (
        <div className="hidden sm:block absolute inset-0 -bottom-24 pointer-events-none z-0">
          <div
            key={`desktop-ambient-bg-${event.id}`}
            className="absolute pointer-events-none transition-opacity duration-500"
            style={{
              top: "-20px",
              right: "-80px",
              width: "75%",
              height: "125%",
              backgroundImage: `url(${src})`,
              backgroundPosition: "center",
              backgroundSize: "cover",
              filter: "blur(72px) saturate(1.45)",
              opacity: fading ? 0 : 0.44,
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 70% at 65% 52%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 65%, rgba(0,0,0,0.05) 78%, transparent 88%)",
              maskImage:
                "radial-gradient(ellipse 75% 70% at 65% 52%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 65%, rgba(0,0,0,0.05) 78%, transparent 88%)",
            }}
            aria-hidden="true"
          />
        </div>
      ) : (
        <div className="hidden sm:block absolute inset-0 pointer-events-none transition-opacity duration-500" style={{ background: preset.bg }}>
          <div
            className="absolute rounded-full blur-[90px] pointer-events-none"
            style={{
              background: preset.blob2,
              width: "60%",
              height: "90%",
              bottom: "-10%",
              right: "-5%",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0EB] via-[#F5F0EB]/30 to-transparent" />
        </div>
      )}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────
   WIDER COVER PHOTO (right side ~70% on tab & desktop)
   • Clean borderless cinematic container
   • Smooth zoom transition
──────────────────────────────────────────────────────────────────── */
function CoverPhoto({ event, fading }) {
  const src = posterSrc(event);
  if (!src) return null;

  return (
    <div
      className={`
        relative w-full flex-1
        transition-all duration-350 ease-out group
        ${fading ? "opacity-0 scale-98 translate-x-2" : "opacity-100 scale-100 translate-x-0"}
      `}
    >
      {/* Main Wide Cover Photo Container — Clean borderless visual presentation */}
      <div className="
        relative w-full overflow-hidden rounded-2xl md:rounded-3xl
        aspect-[16/10] sm:aspect-[16/10] md:aspect-[16/9] lg:aspect-[16/9]
        max-h-[340px] md:max-h-[390px] lg:max-h-[430px] xl:max-h-[460px]
        bg-[#121218]
      ">
        <img
          src={src}
          alt={`${event.name} cover`}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-104 select-none"
          draggable={false}
        />

        {/* Subtle bottom gradient shade */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   ARROW BUTTON
──────────────────────────────────────────────────────────────────── */
function ArrowBtn({ dir, onClick }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous event" : "Next event"}
      className={`
        pointer-events-auto absolute top-1/2 -translate-y-1/2
        w-11 h-11 rounded-full items-center justify-center flex
        bg-white hover:bg-neutral-50 active:scale-95
        text-[#1B1B23] shadow-md border border-black/8
        transition-all duration-150
        focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B1B23]/40
        ${dir === "prev" ? "-left-3 xl:-left-6" : "-right-3 xl:-right-6"}
      `}
    >
      <Icon className="w-5 h-5" strokeWidth={2.2} />
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────────
   MAIN HERO CAROUSEL
──────────────────────────────────────────────────────────────────── */
export function HeroCarousel({ events = [] }) {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const { openSearch } = useSearchModal();

  const featured = events.filter((e) => e.isFeatured !== false);
  const list = featured.length > 0 ? featured : events.slice(0, 5);

  const event = list[index] || {};
  const many = list.length > 1;
  const hasPoster = Boolean(posterSrc(event));

  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("passqo_wishlist");
      const saved = stored ? JSON.parse(stored) : [];
      setWishlisted(saved.includes(event?.id));
    } catch {
      setWishlisted(false);
    }
  }, [event?.id]);

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const stored = localStorage.getItem("passqo_wishlist");
      let saved = stored ? JSON.parse(stored) : [];
      if (wishlisted) {
        saved = saved.filter((id) => id !== event?.id);
      } else {
        saved.push(event?.id);
      }
      localStorage.setItem("passqo_wishlist", JSON.stringify(saved));
      setWishlisted(!wishlisted);
    } catch {
      setWishlisted(!wishlisted);
    }
  };

  const goDir = useCallback(
    (dir) => {
      if (fading || list.length <= 1) return;
      setFading(true);
      setTimeout(() => {
        setIndex((i) => (i + dir + list.length) % list.length);
        setFading(false);
      }, 250);
    },
    [fading, list.length]
  );

  /* Touch / Drag Gesture handling */
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const isDragging = useRef(false);
  const wasDragging = useRef(false);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches ? e.touches[0].clientX : e.clientX;
    touchEndX.current = touchStartX.current;
    isDragging.current = true;
    wasDragging.current = false;
  };

  const onTouchMove = (e) => {
    if (!isDragging.current || touchStartX.current === null) return;
    touchEndX.current = e.touches ? e.touches[0].clientX : e.clientX;
  };

  const onTouchEnd = () => {
    if (!isDragging.current || touchStartX.current === null || touchEndX.current === null) {
      isDragging.current = false;
      return;
    }
    const diffX = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 45;

    if (Math.abs(diffX) > minSwipeDistance) {
      wasDragging.current = true;
      if (diffX > 0) goDir(1);
      else goDir(-1);
    } else {
      wasDragging.current = false;
    }
    touchStartX.current = null;
    touchEndX.current = null;
    isDragging.current = false;
  };

  const handleHeroClick = (e) => {
    // If user clicked inside an interactive button or link, let it handle its own event
    if (e.target.closest("button, a, input, [role='button']")) {
      return;
    }
    // If the user performed a drag gesture, ignore the click
    if (wasDragging.current) {
      wasDragging.current = false;
      return;
    }
    if (event?.slug || event?.id) {
      navigate(`/events/${event.slug || event.id}`);
    }
  };

  /* auto-advance every 6 s */
  useEffect(() => {
    if (list.length <= 1) return;
    const id = setInterval(() => goDir(1), 6000);
    return () => clearInterval(id);
  }, [goDir, list.length]);

  if (!list || list.length === 0) return null;

  return (
    <>
      {/* ── MOBILE HERO (< sm) — Atmospheric Blurred Backdrop + Poster on top + Details below ── */}
      <section
        aria-label="Featured event"
        className="sm:hidden relative w-full px-4 xs:px-5 pt-20 xs:pt-22 pb-5 select-none cursor-grab active:cursor-grabbing touch-pan-y flex flex-col items-center"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onMouseDown={onTouchStart}
        onMouseMove={onTouchMove}
        onMouseUp={onTouchEnd}
        onMouseLeave={onTouchEnd}
      >
        {/* Background Atmospheric Blur behind the poster that covers the bg and navbar area */}
        <HeroBg event={event} fading={fading} />

        {/* Content Container: Centered max-width keeping all elements aligned */}
        <div onClick={handleHeroClick} className="relative z-10 w-full max-w-[440px] flex flex-col cursor-pointer">
          {/* 1. Poster Banner on Top */}
          <div className="relative w-full aspect-[16/10] xs:aspect-[16/9] rounded-2xl overflow-hidden bg-[#121218] shadow-md border border-white/40">
            {posterSrc(event) ? (
              <img
                key={`mobile-hero-poster-${event.id}`}
                src={posterSrc(event)}
                alt={event.name}
                className={`
                  w-full h-full object-cover object-center
                  transition-opacity duration-300
                  ${fading ? "opacity-0" : "opacity-100"}
                `}
              />
            ) : (
              <div
                className="w-full h-full"
                style={{ background: pickNoImagePreset(event.id).bg }}
              />
            )}

            {/* Badges on top of poster */}
            {(event.isBlockchain || event.isSponsored) && (
              <div className="absolute top-2.5 left-2.5 flex gap-1.5 flex-wrap z-10 pointer-events-none">
                {event.isBlockchain && (
                  <span className="inline-flex items-center gap-1 bg-[#1B1B23]/90 text-white border border-white/20 text-[10px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md">
                    <span className="text-[#39E58C] text-[9px]">lıllı</span> On-Chain
                  </span>
                )}
                {event.isSponsored && (
                  <span className="bg-[#FFB020] text-black text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                    ✦ Featured
                  </span>
                )}
              </div>
            )}
          </div>

          {/* 2. Event Details BELOW Poster (Zero overlap, beautifully aligned) */}
          <div
            className={`
              flex flex-col gap-2 mt-3.5 w-full
              transition-opacity duration-250
              ${fading ? "opacity-0" : "opacity-100"}
            `}
          >
            {/* Date */}
            <div className="flex items-center gap-1.5 text-xs xs:text-[13px] font-bold text-[#FF4E7A] font-label tracking-wide">
              <Calendar className="w-3.5 h-3.5" />
              <span>{heroDate(event.date, event.timezone)}</span>
            </div>

            {/* Title */}
            <h2 className="text-xl xs:text-2xl font-display font-extrabold text-[#1B1B23] leading-snug line-clamp-2">
              {event.name}
            </h2>

            {/* Venue & Price */}
            <div className="flex flex-col gap-1 text-xs xs:text-[13px] text-[#4B4B5A] font-medium">
              <p className="flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#8C8C9E] flex-shrink-0" />
                <span className="truncate">{eventLocationLine(event)}</span>
              </p>
              <p className="flex items-center gap-1.5 font-bold text-[#1B1B23]">
                <Users className="w-3.5 h-3.5 text-[#8C8C9E] flex-shrink-0" />
                <span>{priceLabel(event)}</span>
              </p>
            </div>

            {/* CTA Row with Big Book passes Button + Heart */}
            <div className="flex items-center gap-2.5 mt-1.5 w-full">
              <Link
                to={`/events/${event.slug || event.id}`}
                className="
                  flex-1 inline-flex items-center justify-center gap-2
                  bg-[#FF4E7A] hover:bg-[#e03d67] active:scale-95
                  text-white font-label font-bold text-xs xs:text-sm
                  py-3.5 rounded-full shadow-[0_4px_16px_rgba(255,78,122,0.38)]
                  transition-all duration-150
                "
              >
                <span>{event.minPrice === 0 ? "Register Free" : "Book passes"}</span>
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </Link>

              <button
                type="button"
                onClick={toggleWishlist}
                aria-label="Save pass"
                className="
                  w-12 h-12 rounded-full bg-white hover:bg-neutral-50 active:scale-95
                  border border-black/8 shadow-2xs flex items-center justify-center text-[#1B1B23] hover:text-[#FF4E7A]
                  transition-all cursor-pointer flex-shrink-0
                "
              >
                <Heart className={`w-4 h-4 ${wishlisted ? "fill-[#FF4E7A] text-[#FF4E7A]" : "stroke-[2]"}`} />
              </button>
            </div>
          </div>

          {/* 3. Carousel Dots */}
          {many && (
            <div className="flex items-center justify-center gap-2 mt-4">
              {list.map((e, i) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => {
                    if (!fading && i !== index) {
                      setFading(true);
                      setTimeout(() => {
                        setIndex(i);
                        setFading(false);
                      }, 250);
                    }
                  }}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={i === index}
                  className={`rounded-full transition-all duration-250 ${i === index
                    ? "w-5 h-[6px] bg-[#1B1B23]"
                    : "w-[6px] h-[6px] bg-[#1B1B23]/25 hover:opacity-80"
                    }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── DESKTOP HERO (>= sm) — Original balanced Figma layout ── */}
      <section
        aria-roledescription="carousel"
        aria-label="Featured events"
        className="hidden sm:block relative w-full select-none cursor-grab active:cursor-grabbing touch-pan-y overflow-x-clip"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onMouseDown={onTouchStart}
        onMouseMove={onTouchMove}
        onMouseUp={onTouchEnd}
        onMouseLeave={onTouchEnd}
      >
        <div className="relative w-full min-h-[480px] md:min-h-[530px] lg:min-h-[570px] bg-transparent flex flex-col justify-center">
          {/* Background (image-blur OR soft gradient) */}
          <HeroBg event={event} fading={fading} />

          {/* Content — Left 30% Details & Right 70% Wide Cover Photo */}
          <div
            onClick={handleHeroClick}
            className={`
              relative z-10 mx-auto w-full max-w-[1280px]
              px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16
              pt-24 md:pt-28 lg:pt-32 pb-8 md:pb-10 lg:pb-12
              flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-6 md:gap-8 lg:gap-10
              transition-opacity duration-250 cursor-pointer
              ${fading ? "opacity-0" : "opacity-100"}
            `}
          >
            {/* LEFT: Event Details (Balanced 44% on tablet, 34% on large desktop) */}
            <div className={`flex flex-col gap-3 sm:gap-3.5 lg:gap-4 w-full ${hasPoster ? "sm:w-[46%] md:w-[42%] lg:w-[35%] xl:w-[32%] flex-shrink-0" : "max-w-3xl mx-auto text-center items-center"}`}>
              {/* Badges */}
              {(event.isBlockchain || event.isSponsored) && (
                <div className="flex gap-2 flex-wrap">
                  {event.isBlockchain && (
                    <span className="inline-flex items-center gap-1.5 bg-[#1B1B23] text-white border border-white/20 text-[11px] font-bold px-3 py-1 rounded-full shadow-xs font-label">
                      <span className="text-[#39E58C] text-[10px] tracking-tight">lıllı</span> On-Chain
                    </span>
                  )}
                  {event.isSponsored && (
                    <span className="bg-[#FFB020]/20 text-[#8C6000] text-[11px] font-bold px-3 py-1 rounded-full border border-[#FFB020]/40 font-label">
                      ✦ Featured
                    </span>
                  )}
                </div>
              )}

              {/* Date */}
              <div className="flex items-center gap-2 text-xs sm:text-[13px] lg:text-sm font-bold text-[#FF4E7A] font-label tracking-wide">
                <Calendar className="w-4 h-4 stroke-[2.2]" />
                <span>{heroDate(event.date, event.timezone)}</span>
              </div>

              {/* Title — Balanced scaling across tablet and desktop */}
              <h2 className="text-2xl sm:text-[26px] md:text-3xl lg:text-[38px] xl:text-[44px] font-display font-extrabold text-[#1B1B23] leading-[1.14] line-clamp-3 tracking-tight">
                {event.name}
              </h2>

              {/* Venue */}
              <div className="flex items-center gap-2 text-xs sm:text-[13px] lg:text-sm text-[#4B4B5A] font-medium truncate">
                <MapPin className="w-4 h-4 text-[#8C8C9E] flex-shrink-0" />
                <span className="truncate">{eventLocationLine(event)}</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2 text-xs sm:text-[13px] lg:text-sm font-bold text-[#1B1B23]">
                <Users className="w-4 h-4 text-[#8C8C9E] flex-shrink-0" />
                <span>{priceLabel(event)}</span>
              </div>

              {/* CTA Row: Big Book passes Button + Heart Bookmark */}
              <div className="flex items-center gap-2.5 sm:gap-3 mt-1 sm:mt-2">
                <Link
                  to={`/events/${event.slug || event.id}`}
                  className="
                    inline-flex items-center gap-2
                    bg-[#FF4E7A] hover:bg-[#e03d67] active:scale-95
                    text-white font-label font-bold text-xs sm:text-sm md:text-base
                    px-6 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4 rounded-full shadow-[0_6px_22px_rgba(255,78,122,0.38)]
                    transition-all duration-150
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4E7A]/50 focus-visible:ring-offset-2
                  "
                >
                  <span>{event.minPrice === 0 ? "Register Free" : "Book passes"}</span>
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                </Link>

                <button
                  type="button"
                  onClick={toggleWishlist}
                  aria-label="Save pass"
                  className="
                    w-11 h-11 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-full
                    bg-white hover:bg-neutral-50 active:scale-95
                    border border-black/8 shadow-2xs
                    flex items-center justify-center text-[#1B1B23] hover:text-[#FF4E7A]
                    transition-all cursor-pointer flex-shrink-0
                  "
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? "fill-[#FF4E7A] text-[#FF4E7A]" : "stroke-[2]"}`} />
                </button>
              </div>
            </div>

            {/* RIGHT: Wide Cover Photo */}
            {hasPoster && (
              <div className="w-full sm:w-[54%] md:w-[58%] lg:w-[65%] xl:w-[68%] flex-1 flex items-center justify-center">
                <CoverPhoto event={event} fading={fading} />
              </div>
            )}
          </div>

          {/* ── Dots ─────────────────────────────────────────────── */}
          {many && (
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
              {list.map((e, i) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => {
                    if (!fading && i !== index) {
                      setFading(true);
                      setTimeout(() => {
                        setIndex(i);
                        setFading(false);
                      }, 250);
                    }
                  }}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={i === index}
                  className={`rounded-full transition-all duration-250 ${i === index
                    ? "w-5 h-[7px] bg-[#1B1B23]"
                    : "w-[7px] h-[7px] bg-[#1B1B23]/25 hover:opacity-80"
                    }`}
                />
              ))}
            </div>
          )}

          {/* ── Arrows (anchored to inner layout) ───────────────── */}
          {many && (
            <div className="hidden lg:block absolute inset-y-0 inset-x-0 pointer-events-none z-30">
              <div className="relative mx-auto max-w-[1280px] h-full px-4 sm:px-6 lg:px-8">
                <ArrowBtn dir="prev" onClick={() => goDir(-1)} />
                <ArrowBtn dir="next" onClick={() => goDir(1)} />
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default HeroCarousel;
