import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { getUser } from "@/lib/auth/storage";
import { EVENT_CATEGORIES, categoryImage } from "@/lib/eventCategories";
import { EventCard } from "@/components/events/EventCard";
import {
  X,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Plus,
  Minus,
  Upload,
  Check,
  Calendar,
  MapPin,
  Ticket,
  Layers,
  Send,
  AlertCircle,
  LayoutGrid,
  Music,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Utensils,
  Trophy,
  Globe,
  Frame,
  Users,
  Heart,
} from "lucide-react";
import {
  EVENT_TYPE_TEMPLATES,
  FEATURE_TOGGLES,
} from "../data/eventTemplates";

const STEPS = [
  { id: 1, label: "Event Type" },
  { id: 2, label: "Event Details" },
  { id: 3, label: "Features & Tickets" },
  { id: 4, label: "Preview & Post" },
];

const CATEGORY_ICONS = {
  MUSIC_ENTERTAINMENT: Music,
  BUSINESS: Briefcase,
  EDUCATION: GraduationCap,
  HEALTH_WELLNESS: HeartPulse,
  FOOD_DRINK: Utensils,
  SPORTS: Trophy,
  VIRTUAL: Globe,
  EXHIBITIONS: Frame,
  COMMUNITY: Users,
  OTHER: LayoutGrid,
};

function buildInitialFeatures(template) {
  const map = {};
  FEATURE_TOGGLES.forEach((f) => {
    map[f.key] = template ? template.recommendedFeatures.includes(f.key) : false;
  });
  return map;
}

const DRAFT_STORAGE_KEY = "passqo_create_event_draft";

export function CreateEventModal({ isOpen, onClose, onCreated, initialCategory = "" }) {
  const user = useMemo(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" },
    []
  );
  const bodyRef = useRef(null);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [isDraggingCover, setIsDraggingCover] = useState(false);

  // Step 1: Event Type (no forced pre-filled details)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "");
  const activeTemplate =
    EVENT_TYPE_TEMPLATES[selectedCategory] || EVENT_TYPE_TEMPLATES.OTHER;
  const ph = activeTemplate.defaults; // Used strictly as placeholders & examples

  // Step 2: Details & Media (empty by default, guided by placeholders)
  const [name, setName] = useState("");
  const [format, setFormat] = useState("IN_PERSON");
  const [ageRestriction, setAgeRestriction] = useState("NONE");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [doors, setDoors] = useState("");
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [galleryImages, setGalleryImages] = useState([]);
  const [newGalleryUrl, setNewGalleryUrl] = useState("");

  // Step 3: Features, Sections & Tiers (empty rows ready to fill, no random defaults)
  const [isBlockchain, setIsBlockchain] = useState(false);
  const [isSellingFast, setIsSellingFast] = useState(false);
  const [showExtraFeatures, setShowExtraFeatures] = useState(false);
  const [features, setFeatures] = useState(() => buildInitialFeatures(null));
  const [headliner, setHeadliner] = useState({
    name: "",
    role: "",
    slot: "",
    bio: "",
    image: "",
  });
  const [supporting, setSupporting] = useState([]);
  const [profiles, setProfiles] = useState([
    { name: "", role: "", company: "", bio: "", image: "" },
  ]);
  const [schedule, setSchedule] = useState([{ time: "", title: "", stage: "" }]);
  const [curriculum, setCurriculum] = useState([
    { module: "Module 1", title: "", duration: "" },
  ]);
  const [tastingMenu, setTastingMenu] = useState([
    { course: "Course 1", title: "", pairing: "" },
  ]);
  const [timedEntry, setTimedEntry] = useState([{ slot: "", remaining: "" }]);
  const [stages, setStages] = useState([
    { name: "", capacity: "", type: "", headliner: "", description: "" },
  ]);
  const [merchandise, setMerchandise] = useState([
    { name: "", price: "", type: "", sizes: "", badge: "", image: "" },
  ]);
  const [sponsors, setSponsors] = useState([
    { name: "", tier: "Gold", category: "", link: "" },
  ]);
  const [networkingNote, setNetworkingNote] = useState("");
  const [dietaryOptionsText, setDietaryOptionsText] = useState("");
  const [accessibilityText, setAccessibilityText] = useState("");
  const [donationTiers, setDonationTiers] = useState([
    { amount: "", label: "", impact: "" },
  ]);
  const [thingsToKnow, setThingsToKnow] = useState([""]);
  const [tiers, setTiers] = useState([
    { id: "t1", name: "", price: "", quantity: "", description: "" },
  ]);

  // Lock background scroll when modal is open & handle initialCategory / saved draft
  useEffect(() => {
    if (!isOpen) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (initialCategory) {
      const tpl = EVENT_TYPE_TEMPLATES[initialCategory] || EVENT_TYPE_TEMPLATES.OTHER;
      setSelectedCategory(initialCategory);
      setFormat(tpl.defaults.format || "IN_PERSON");
      setFeatures(buildInitialFeatures(tpl));
      setStep(2);
    } else {
      try {
        const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === "object") {
            if (parsed.selectedCategory) setSelectedCategory(parsed.selectedCategory);
            if (parsed.name) setName(parsed.name);
            if (parsed.format) setFormat(parsed.format);
            if (parsed.ageRestriction) setAgeRestriction(parsed.ageRestriction);
            if (parsed.startDate) setStartDate(parsed.startDate);
            if (parsed.endDate) setEndDate(parsed.endDate);
            if (parsed.doors) setDoors(parsed.doors);
            if (parsed.venue) setVenue(parsed.venue);
            if (parsed.city) setCity(parsed.city);
            if (parsed.description) setDescription(parsed.description);
            if (parsed.coverImage) setCoverImage(parsed.coverImage);
            if (Array.isArray(parsed.galleryImages)) setGalleryImages(parsed.galleryImages);
            if (Array.isArray(parsed.tiers) && parsed.tiers.length > 0) setTiers(parsed.tiers);
            if (parsed.step && parsed.step >= 1 && parsed.step <= 4) setStep(parsed.step);
          }
        }
      } catch {
        // ignore malformed draft
      }
    }

    return () => {
      document.body.style.overflow = orig;
    };
  }, [isOpen, initialCategory]);

  // Auto-save progress to localStorage while editing
  useEffect(() => {
    if (!isOpen) return;
    if (!selectedCategory && !name && !description && !coverImage) return;
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          step,
          selectedCategory,
          name,
          format,
          ageRestriction,
          startDate,
          endDate,
          doors,
          venue,
          city,
          description,
          coverImage,
          galleryImages,
          tiers,
          updatedAt: Date.now(),
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [
    isOpen,
    step,
    selectedCategory,
    name,
    format,
    ageRestriction,
    startDate,
    endDate,
    doors,
    venue,
    city,
    description,
    coverImage,
    galleryImages,
    tiers,
  ]);

  // Scroll modal body to top when step changes
  useEffect(() => {
    if (isOpen && bodyRef.current) {
      bodyRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [step, isOpen]);

  const clearError = (key) => {
    setErrors((prev) => {
      if (!prev[key] && !prev._banner) return prev;
      const next = { ...prev };
      delete next[key];
      delete next._banner;
      return next;
    });
  };

  // Selecting an event type sets recommended features & format hint, keeps fields empty with placeholders
  const handleSelectCategory = (catValue) => {
    const tpl = EVENT_TYPE_TEMPLATES[catValue] || EVENT_TYPE_TEMPLATES.OTHER;
    setSelectedCategory(catValue);
    setFormat(tpl.defaults.format || "IN_PERSON");
    setFeatures(buildInitialFeatures(tpl));
    setShowExtraFeatures(false);
    clearError("category");
  };

  const processImageFile = (file, target) => {
    if (!file || !file.type?.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      if (!dataUrl) return;
      if (target === "cover") {
        setCoverImage(dataUrl);
        clearError("coverImage");
        setGalleryImages((prev) =>
          prev.includes(dataUrl) ? prev : [dataUrl, ...prev]
        );
      } else {
        setGalleryImages((prev) => [...prev, dataUrl]);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e, target) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processImageFile(file, target);
    e.target.value = "";
  };

  const handleCoverDrop = (e) => {
    e.preventDefault();
    setIsDraggingCover(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) processImageFile(file, "cover");
  };

  // Validate current step before advancing
  const validateStep = (targetStep) => {
    const nextErrors = {};

    if (targetStep === 1) {
      if (!selectedCategory) {
        nextErrors.category = "Please select an event type to continue.";
      }
    }

    if (targetStep === 2) {
      if (!name.trim()) {
        nextErrors.name = "Please add an event title.";
      }
      if (!description.trim()) {
        nextErrors.description = "Please add an event description.";
      }
      if (!startDate) {
        nextErrors.startDate = "Please select a start date and time.";
      }
      if (format !== "ONLINE") {
        if (!venue.trim()) {
          nextErrors.venue = "Please add a venue.";
        }
        if (!city.trim()) {
          nextErrors.city = "Please add a city.";
        }
      }
      if (!coverImage.trim()) {
        nextErrors.coverImage = "Please add a cover image on the card or via URL.";
      }
    }

    if (targetStep === 3) {
      const validTiers = tiers.filter(
        (t) => t.name.trim() && Number(t.quantity) > 0
      );
      if (validTiers.length === 0) {
        nextErrors.tiers =
          "Please add at least one ticket tier with a name and quantity.";
      }
      if (features.lineup && !headliner.name?.trim()) {
        nextErrors.headliner =
          "Please add a headliner name or turn off Artist Lineup.";
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      nextErrors._banner =
        nextErrors.category ||
        "Please add the required information before continuing.";
      setErrors(nextErrors);
      if (bodyRef.current) {
        bodyRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
      return false;
    }

    setErrors({});
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const handleStepClick = (targetId) => {
    if (targetId <= step) {
      setErrors({});
      setStep(targetId);
      return;
    }
    for (let s = step; s < targetId; s += 1) {
      if (!validateStep(s)) return;
    }
    setStep(targetId);
  };

  // Build Complete Event Object Compatible with EventCard & EventDetailPage
  const previewEvent = useMemo(() => {
    const validPrices = tiers
      .filter((t) => t.price !== "" && !Number.isNaN(Number(t.price)))
      .map((t) => Number(t.price));
    const minPrice = validPrices.length > 0 ? Math.min(...validPrices) : 0;
    const isoStart = startDate ? new Date(startDate).toISOString() : "";
    const isoEnd = endDate ? new Date(endDate).toISOString() : undefined;

    const details = {
      doors: doors.trim() || undefined,
      heroImages:
        galleryImages.length > 0
          ? galleryImages
          : coverImage
          ? [coverImage]
          : [],
      features: { ...features },
      thingsToKnow: thingsToKnow.map((x) => x.trim()).filter(Boolean),
    };

    if (features.lineup && (headliner?.name?.trim() || supporting.length > 0)) {
      details.lineup = {
        headliner: headliner?.name?.trim() ? headliner : undefined,
        supporting: supporting.filter((s) => s.name?.trim()),
      };
    }

    if (features.profiles && profiles.some((p) => p.name?.trim())) {
      details.speakers = profiles
        .filter((p) => p.name?.trim())
        .map((p) => ({
          name: p.name,
          role: p.role,
          bio: p.bio,
          company: p.company || ph.profilesTitle || "Featured Host",
          image: p.image || "/images/figma-sample/goa/headliner.png",
        }));
    }

    if (features.schedule && schedule.some((s) => s.title?.trim())) {
      details.schedule = schedule.filter((s) => s.title?.trim());
    }

    if (features.curriculumSyllabus && curriculum.some((m) => m.title?.trim())) {
      details.curriculum = curriculum
        .filter((m) => m.title?.trim())
        .map((m, i) => ({
          week: m.module || `Module ${i + 1}`,
          title: m.title,
          duration: m.duration || "60 mins",
          topics: [],
        }));
    }

    if (features.tastingMenu && tastingMenu.some((c) => c.title?.trim())) {
      details.tastingMenu = tastingMenu
        .filter((c) => c.title?.trim())
        .map((c, i) => ({
          course: c.course || `Course ${i + 1}`,
          dish: c.title,
          description: "",
          pairing: c.pairing || "",
        }));
    }

    if (features.timedEntrySlots && timedEntry.some((t) => t.slot?.trim())) {
      details.timedEntrySlots = timedEntry
        .filter((t) => t.slot?.trim())
        .map((t) => ({
          slot: t.slot,
          availability: Number(t.remaining) > 10 ? "Available" : "Filling Fast",
          status: Number(t.remaining) > 10 ? "open" : "fast",
          capacity: `${t.remaining || 20} spots left`,
        }));
    }

    if (features.stages && stages.some((s) => s.name?.trim())) {
      details.stages = stages
        .filter((s) => s.name?.trim())
        .map((s) => ({
          name: s.name,
          capacity: s.capacity ? `${s.capacity} Capacity` : "Open Zone",
          type: s.type || "Performance Zone",
          headliner: s.headliner || "",
          description: s.description || "",
        }));
    }

    if (features.merchandisePreorder && merchandise.some((m) => m.name?.trim())) {
      details.merchandise = merchandise
        .filter((m) => m.name?.trim())
        .map((m) => ({
          name: m.name,
          price: m.price ? `₹${m.price}` : "Included",
          type: m.type || "Merchandise",
          sizes: m.sizes || "",
          badge: m.badge || "Pre-order",
          image: m.image || "/images/figma-sample/goa/headliner.png",
        }));
    }

    if (features.partnerSponsors && sponsors.some((sp) => sp.name?.trim())) {
      details.sponsors = sponsors
        .filter((sp) => sp.name?.trim())
        .map((sp) => ({
          name: sp.name,
          tier: sp.tier || "Gold",
          category: sp.category || "Official Partner",
          link: sp.link || "",
        }));
    }

    if (features.b2bNetworking && networkingNote.trim()) {
      details.networking = { summary: networkingNote.trim() };
    }

    if (
      features.dietaryAndAccessibility &&
      (dietaryOptionsText.trim() || accessibilityText.trim())
    ) {
      details.dietaryAndAccessibility = {
        dietaryOptions: dietaryOptionsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        accessibilityAccommodations: accessibilityText.trim() || undefined,
      };
    }

    if (
      features.donationBasedTickets &&
      donationTiers.some((d) => d.label?.trim() || d.amount?.trim())
    ) {
      details.donationTiers = donationTiers
        .filter((d) => d.label?.trim() || d.amount?.trim())
        .map((d) => ({
          amount: d.amount ? `₹${d.amount}` : "Custom",
          label: d.label || "Community Supporter",
          impact: d.impact || "Supports community access.",
        }));
    }

    return {
      id: "preview",
      slug: "preview",
      name: name.trim() || "Your Event Title",
      category: selectedCategory || "OTHER",
      format,
      ageRestriction,
      date: isoStart || new Date().toISOString(),
      hasExplicitDate: Boolean(startDate),
      endDate: isoEnd,
      timezone: "Asia/Kolkata",
      venue:
        format === "ONLINE"
          ? "Online Event"
          : venue.trim() || "Add venue location",
      city: format === "ONLINE" ? "Online" : city.trim() || "City",
      description: description.trim(),
      image: coverImage,
      minPrice,
      isBlockchain,
      isSellingFast,
      totalSold: 0,
      organiser: {
        name: user?.name || "man events",
        slug: "man-events",
        verified: true,
        bio: "Verified PassQo event organiser.",
      },
      tiers: tiers
        .filter((t) => t.name.trim())
        .map((t, idx) => ({
          id: String(t.id || `tier-${idx}`),
          name: t.name.trim(),
          price: Number(t.price) || 0,
          quantity: Number(t.quantity) || 100,
          sold: 0,
          description: t.description || "",
        })),
      details,
    };
  }, [
    name,
    selectedCategory,
    format,
    ageRestriction,
    startDate,
    endDate,
    doors,
    venue,
    city,
    description,
    coverImage,
    galleryImages,
    isBlockchain,
    isSellingFast,
    features,
    headliner,
    supporting,
    profiles,
    schedule,
    curriculum,
    tastingMenu,
    timedEntry,
    thingsToKnow,
    tiers,
    ph,
    user,
  ]);

  const handleOpenPreviewNewTab = () => {
    try {
      localStorage.setItem("passqo_event_preview", JSON.stringify(previewEvent));
      window.open("/events/preview", "_blank", "noopener,noreferrer");
    } catch {
      // ignore
    }
  };

  const handlePost = (isDraft) => {
    const newEvt = {
      ...previewEvent,
      id: "evt-" + Date.now(),
      slug: `evt-${Date.now()}`,
      status: isDraft ? "DRAFT" : "LIVE",
      price: previewEvent.minPrice,
      totalCapacity: tiers.reduce(
        (sum, t) => sum + (Number(t.quantity) || 0),
        0
      ),
      ticketsSold: 0,
    };
    try {
      localStorage.setItem("passqo_event_preview", JSON.stringify(newEvt));
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
    if (onCreated) onCreated(newEvt);
    setStep(1);
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  const formattedPreviewDate = startDate
    ? new Date(startDate).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }) +
      " · " +
      new Date(startDate).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    : "Select date & time";

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[220] flex items-center justify-center p-3 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        />

        {/* Fixed-Size Clean Pop-Up Wizard Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 10 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className="relative z-10 w-[95vw] sm:w-full max-w-4xl h-[88vh] sm:h-[740px] max-h-[90vh] bg-[#F8F5F0] rounded-3xl border border-black/10 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Fixed Header + Stepper */}
          <div className="px-6 pt-5 pb-4 border-b border-black/8 bg-white space-y-3.5 flex-shrink-0">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#00C896] text-white flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1B1B23] leading-tight">
                    Create Event
                  </h3>
                  <p className="text-xs text-[#6B6B80]">
                    Step {step} of 4 · {STEPS[step - 1].label}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-[#6B6B80] hover:text-[#1B1B23] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 4-Step Progress Bar */}
            <div className="grid grid-cols-4 gap-2">
              {STEPS.map((s) => {
                const active = step === s.id;
                const done = step > s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleStepClick(s.id)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer truncate flex items-center justify-center gap-1.5 border ${
                      active
                        ? "bg-[#1B1B23] text-white border-[#1B1B23]"
                        : done
                        ? "bg-white text-[#008A66] border-[#00C896]"
                        : "bg-[#F8F5F0] text-[#6B6B80] border-black/8 hover:border-black/20"
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5 flex-shrink-0" />}
                    <span className="truncate">
                      {s.id}. {s.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Body (Fixed outer card height; clean internal scroll) */}
          <div ref={bodyRef} className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-5">
            {errors._banner && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>{errors._banner}</span>
              </div>
            )}

            {/* ── STEP 1: EVENT TYPE (CLEAN WHITE CARDS, GREEN STROKE ONLY, NO MINUS SYMBOL) ── */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-display font-bold text-base sm:text-lg text-[#1B1B23]">
                    Choose your event type
                  </h4>
                  <p className="text-xs text-[#6B6B80] mt-0.5">
                    Select a category to see only the features and fields relevant to your event.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                  {EVENT_CATEGORIES.map((cat) => {
                    const tpl =
                      EVENT_TYPE_TEMPLATES[cat.value] ||
                      EVENT_TYPE_TEMPLATES.OTHER;
                    const isSelected = selectedCategory === cat.value;
                    const imgUrl = categoryImage(cat.value);
                    const FallbackIcon =
                      CATEGORY_ICONS[cat.value] || LayoutGrid;

                    return (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => handleSelectCategory(cat.value)}
                        className={`relative p-4 rounded-2xl bg-white text-left transition-colors cursor-pointer flex flex-col justify-between gap-3 min-h-[168px] border-[1.5px] ${
                          isSelected
                            ? "border-[#00C896]"
                            : "border-black/10 hover:border-black/25"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                            {imgUrl ? (
                              <img
                                src={imgUrl}
                                alt={cat.label}
                                className="w-12 h-12 object-contain"
                              />
                            ) : (
                              <FallbackIcon className="w-7 h-7 text-[#1B1B23]" />
                            )}
                          </div>

                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-[#00C896] text-white flex items-center justify-center flex-shrink-0">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          )}
                        </div>

                        <div className="space-y-1">
                          <p className="font-display font-bold text-xs sm:text-[13px] text-[#1B1B23] leading-snug">
                            {cat.label}
                          </p>
                          <p className="text-[11px] text-[#6B6B80] line-clamp-2 leading-relaxed">
                            {tpl.badge}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── STEP 2: LEFT INFO BLOCKS + RIGHT INTERACTIVE CARD PREVIEW ── */}
            {step === 2 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Side: Add Information */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-black/8 space-y-3">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                      Basic Information
                    </p>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#6B6B80] mb-1">
                        Event Title *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearError("name");
                        }}
                        placeholder={`e.g. ${ph.name}`}
                        className={`w-full h-10 px-3.5 rounded-xl border bg-white text-xs sm:text-sm font-semibold text-[#1B1B23] placeholder:text-[#9CA3AF] placeholder:font-normal focus:outline-none ${
                          errors.name
                            ? "border-rose-400 focus:border-rose-500"
                            : "border-black/12 focus:border-[#00C896]"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-rose-600 font-medium mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#6B6B80] mb-1">
                          Event Format
                        </label>
                        <select
                          value={format}
                          onChange={(e) => setFormat(e.target.value)}
                          className="w-full h-9 px-3 rounded-xl border border-black/12 bg-white text-xs font-medium text-[#1B1B23] focus:outline-none focus:border-[#00C896]"
                        >
                          <option value="IN_PERSON">In-Person</option>
                          <option value="ONLINE">Online / Virtual</option>
                          <option value="HYBRID">Hybrid</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#6B6B80] mb-1">
                          Age Restriction
                        </label>
                        <select
                          value={ageRestriction}
                          onChange={(e) => setAgeRestriction(e.target.value)}
                          className="w-full h-9 px-3 rounded-xl border border-black/12 bg-white text-xs font-medium text-[#1B1B23] focus:outline-none focus:border-[#00C896]"
                        >
                          <option value="NONE">All Ages</option>
                          <option value="EIGHTEEN_PLUS">18+ Only</option>
                          <option value="TWENTY_ONE_PLUS">21+ Only</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-[11px] font-semibold text-[#6B6B80]">
                          About This Event *
                        </label>
                        <span className="text-[10px] text-[#9CA3AF]">
                          {description.length}/500
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        maxLength={500}
                        value={description}
                        onChange={(e) => {
                          setDescription(e.target.value);
                          clearError("description");
                        }}
                        placeholder={`e.g. ${ph.description}`}
                        className={`w-full p-3 rounded-xl border bg-white text-xs text-[#1B1B23] placeholder:text-[#9CA3AF] focus:outline-none resize-none ${
                          errors.description
                            ? "border-rose-400 focus:border-rose-500"
                            : "border-black/12 focus:border-[#00C896]"
                        }`}
                      />
                      {errors.description && (
                        <p className="text-[11px] text-rose-600 font-medium mt-1">
                          {errors.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-black/8 space-y-3">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                      Date, Time &amp; Venue
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#6B6B80] mb-1">
                          Start Date &amp; Time *
                        </label>
                        <input
                          type="datetime-local"
                          value={startDate}
                          onChange={(e) => {
                            setStartDate(e.target.value);
                            clearError("startDate");
                          }}
                          className={`w-full h-9 px-3 rounded-xl border bg-white text-xs focus:outline-none ${
                            errors.startDate
                              ? "border-rose-400"
                              : "border-black/12 focus:border-[#00C896]"
                          }`}
                        />
                        {errors.startDate && (
                          <p className="text-[11px] text-rose-600 font-medium mt-1">
                            {errors.startDate}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#6B6B80] mb-1">
                          End Date &amp; Time (Optional)
                        </label>
                        <input
                          type="datetime-local"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="w-full h-9 px-3 rounded-xl border border-black/12 bg-white text-xs focus:outline-none focus:border-[#00C896]"
                        />
                      </div>
                    </div>

                    <input
                      type="text"
                      value={doors}
                      onChange={(e) => setDoors(e.target.value)}
                      placeholder={`e.g. ${ph.doors}`}
                      className="w-full h-9 px-3 rounded-xl border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#00C896]"
                    />

                    {format !== "ONLINE" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <input
                            type="text"
                            value={venue}
                            onChange={(e) => {
                              setVenue(e.target.value);
                              clearError("venue");
                            }}
                            placeholder={`e.g. ${ph.venue}`}
                            className={`w-full h-9 px-3 rounded-xl border bg-white text-xs placeholder:text-[#9CA3AF] focus:outline-none ${
                              errors.venue
                                ? "border-rose-400"
                                : "border-black/12 focus:border-[#00C896]"
                            }`}
                          />
                          {errors.venue && (
                            <p className="text-[11px] text-rose-600 font-medium mt-1">
                              {errors.venue}
                            </p>
                          )}
                        </div>
                        <div>
                          <input
                            type="text"
                            value={city}
                            onChange={(e) => {
                              setCity(e.target.value);
                              clearError("city");
                            }}
                            placeholder={`e.g. ${ph.city}`}
                            className={`w-full h-9 px-3 rounded-xl border bg-white text-xs placeholder:text-[#9CA3AF] focus:outline-none ${
                              errors.city
                                ? "border-rose-400"
                                : "border-black/12 focus:border-[#00C896]"
                            }`}
                          />
                          {errors.city && (
                            <p className="text-[11px] text-rose-600 font-medium mt-1">
                              {errors.city}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side: Interactive Card Preview (Plus button directly on card if no image yet!) */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B6B80]">
                        Live Card Preview
                      </p>
                    </div>

                    {/* Interactive Card Mirror */}
                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-white shadow-xs">
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDraggingCover(true);
                        }}
                        onDragLeave={() => setIsDraggingCover(false)}
                        onDrop={handleCoverDrop}
                        className={`relative h-44 bg-[#F8F5F0] flex items-center justify-center overflow-hidden transition-colors ${
                          isDraggingCover ? "ring-2 ring-inset ring-[#00C896] bg-[#00C896]/10" : ""
                        }`}
                      >
                        {coverImage ? (
                          <>
                            <img
                              src={coverImage}
                              alt="Event cover"
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => setCoverImage("")}
                              title="Remove cover image"
                              aria-label="Remove cover image"
                              className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-white/95 hover:bg-rose-50 text-[#1B1B23] hover:text-rose-600 border border-black/10 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                            </button>
                            <label className="absolute bottom-2.5 right-2.5 px-2.5 py-1.5 rounded-full bg-black/70 hover:bg-black text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors">
                              <Upload className="w-3 h-3" />
                              <span>Replace</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleFileUpload(e, "cover")}
                              />
                            </label>
                          </>
                        ) : (
                          <label
                            className={`w-full h-full flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${
                              errors.coverImage
                                ? "bg-rose-50/70 hover:bg-rose-50"
                                : "hover:bg-black/[0.03]"
                            }`}
                          >
                            <div className="w-11 h-11 rounded-full bg-white border border-black/12 flex items-center justify-center text-[#1B1B23] shadow-2xs">
                              <Upload className="w-4 h-4 stroke-[2.5] text-[#008A66]" />
                            </div>
                            <div className="text-center px-4">
                              <p className="text-xs font-bold text-[#1B1B23]">
                                {isDraggingCover ? "Drop image to upload" : "Click or drag & drop cover image"}
                              </p>
                              <p className="text-[11px] text-[#6B6B80]">
                                Recommended 16:9 · JPG, PNG or WebP
                              </p>
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e, "cover")}
                            />
                          </label>
                        )}

                        <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-[#6B6B80]">
                          <Heart className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <div className="p-3.5 space-y-1.5">
                        <p className="text-[11px] font-bold text-[#FF4E7A]">
                          {formattedPreviewDate}
                        </p>
                        <h4 className="font-display font-bold text-sm text-[#1B1B23] line-clamp-1">
                          {name.trim() || `e.g. ${ph.name}`}
                        </h4>
                        <p className="text-xs text-[#6B6B80] line-clamp-1">
                          {format === "ONLINE"
                            ? "Online Event"
                            : venue.trim() || city.trim()
                            ? `${venue.trim()}${venue.trim() && city.trim() ? " · " : ""}${city.trim()}`
                            : `e.g. ${ph.venue}, ${ph.city}`}
                        </p>
                      </div>
                    </div>

                    {errors.coverImage && (
                      <p className="text-[11px] text-rose-600 font-medium">
                        {errors.coverImage}
                      </p>
                    )}

                    {/* Or paste image URL / add gallery photos */}
                    <div className="space-y-2 pt-1">
                      <input
                        type="text"
                        value={coverImage}
                        onChange={(e) => {
                          setCoverImage(e.target.value);
                          clearError("coverImage");
                        }}
                        placeholder="Or paste cover image URL..."
                        className="w-full h-8 px-2.5 rounded-lg border border-black/10 bg-white text-xs placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#00C896]"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={newGalleryUrl}
                          onChange={(e) => setNewGalleryUrl(e.target.value)}
                          placeholder="Add extra gallery image URL..."
                          className="flex-1 h-8 px-2.5 rounded-lg border border-black/10 bg-white text-xs placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#00C896]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!newGalleryUrl.trim()) return;
                            setGalleryImages((p) => [...p, newGalleryUrl.trim()]);
                            setNewGalleryUrl("");
                          }}
                          className="h-8 px-2.5 rounded-lg bg-[#1B1B23] text-white text-[11px] font-bold cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    {galleryImages.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {galleryImages.map((src, idx) => (
                          <div
                            key={`${src}-${idx}`}
                            className="relative w-12 h-9 rounded-lg overflow-hidden border border-black/10 group"
                          >
                            <img src={src} alt="" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() =>
                                setGalleryImages((p) => p.filter((_, i) => i !== idx))
                              }
                              className="absolute inset-0 bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                              aria-label="Remove gallery photo"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 3: EVENT-TYPE FEATURES + 13 EXTRA FEATURE PILLS + TICKETS ── */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-black/8 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                        {EVENT_CATEGORIES.find((c) => c.value === selectedCategory)?.label || "Event"} Features
                      </p>
                      <p className="text-[11px] text-[#6B6B80]">
                        Only features matching your event type are shown. Add more below if needed.
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold text-[#1B1B23]">
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isBlockchain}
                          onChange={(e) => setIsBlockchain(e.target.checked)}
                          className="accent-[#00C896]"
                        />
                        <span>On-Chain Verified</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isSellingFast}
                          onChange={(e) => setIsSellingFast(e.target.checked)}
                          className="accent-[#FF4E7A]"
                        />
                        <span>Selling Fast</span>
                      </label>
                    </div>
                  </div>

                  {/* Relevant Features for Selected Event Type + Any Enabled Extra Features */}
                  <div className="flex flex-wrap gap-2">
                    {FEATURE_TOGGLES.filter(
                      (f) =>
                        activeTemplate.recommendedFeatures.includes(f.key) ||
                        Boolean(features[f.key])
                    ).map((f) => {
                      const enabled = Boolean(features[f.key]);
                      return (
                        <button
                          key={f.key}
                          type="button"
                          onClick={() => {
                            setFeatures((prev) => ({
                              ...prev,
                              [f.key]: !prev[f.key],
                            }));
                            clearError("headliner");
                          }}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                            enabled
                              ? "bg-white text-[#008A66] border-[#00C896]"
                              : "bg-[#F8F5F0] text-[#4A4A58] border-black/8 hover:border-black/20"
                          }`}
                        >
                          {enabled ? (
                            <Minus className="w-3 h-3 stroke-[2.5]" />
                          ) : (
                            <Plus className="w-3 h-3" />
                          )}
                          <span>{f.label}</span>
                        </button>
                      );
                    })}

                    {/* Toggle Extra Pills */}
                    <button
                      type="button"
                      onClick={() => setShowExtraFeatures((v) => !v)}
                      className="px-3 py-1.5 rounded-full text-xs font-bold border border-dashed border-black/20 text-[#1B1B23] hover:border-[#00C896] hover:text-[#008A66] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Plus className="w-3 h-3" />
                      <span>
                        {showExtraFeatures ? "Hide Extra Features" : "Extra Features (13)"}
                      </span>
                    </button>
                  </div>

                  {/* Expandable 13 Extra Feature Pills */}
                  {showExtraFeatures && (
                    <div className="pt-3 border-t border-black/6 space-y-2">
                      <p className="text-[11px] font-bold text-[#6B6B80]">
                        Click any extra feature pill to add it to your event:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {FEATURE_TOGGLES.map((f) => {
                          const enabled = Boolean(features[f.key]);
                          return (
                            <button
                              key={`extra-${f.key}`}
                              type="button"
                              onClick={() => {
                                setFeatures((prev) => ({
                                  ...prev,
                                  [f.key]: !prev[f.key],
                                }));
                                clearError("headliner");
                              }}
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                                enabled
                                  ? "bg-white text-[#008A66] border-[#00C896]"
                                  : "bg-[#F8F5F0] text-[#4A4A58] border-black/8 hover:border-black/20"
                              }`}
                            >
                              {enabled ? (
                                <Check className="w-3 h-3 stroke-[2.5]" />
                              ) : (
                                <Plus className="w-3 h-3" />
                              )}
                              <span>{f.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Type-Specific Content Blocks */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {features.lineup && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Artist Lineup (Headliner &amp; Supporting)
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setSupporting((p) => [
                              ...p,
                              { name: "", role: "", slot: "", image: "" },
                            ])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Supporting Act
                        </button>
                      </div>

                      <div className="flex items-start gap-3">
                        <label className="w-14 h-14 rounded-xl border border-black/12 bg-[#F8F5F0] flex items-center justify-center overflow-hidden flex-shrink-0 cursor-pointer relative group">
                          {headliner.image ? (
                            <img
                              src={headliner.image}
                              alt="Headliner"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="flex flex-col items-center text-[#6B6B80]">
                              <Plus className="w-4 h-4" />
                              <span className="text-[9px] font-semibold">Photo</span>
                            </div>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              const r = new FileReader();
                              r.onload = () =>
                                setHeadliner((p) => ({
                                  ...p,
                                  image: String(r.result || ""),
                                }));
                              r.readAsDataURL(f);
                            }}
                          />
                        </label>

                        <div className="flex-1 space-y-2">
                          <input
                            type="text"
                            placeholder="e.g. Mira Collective (Headliner) *"
                            value={headliner.name}
                            onChange={(e) => {
                              setHeadliner((p) => ({ ...p, name: e.target.value }));
                              clearError("headliner");
                            }}
                            className={`w-full h-9 px-3 rounded-xl border bg-white text-xs placeholder:text-[#9CA3AF] ${
                              errors.headliner ? "border-rose-400" : "border-black/12"
                            }`}
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="e.g. Live Electronic"
                              value={headliner.role}
                              onChange={(e) =>
                                setHeadliner((p) => ({ ...p, role: e.target.value }))
                              }
                              className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                            />
                            <input
                              type="text"
                              placeholder="e.g. 9:30 PM · Main Stage"
                              value={headliner.slot}
                              onChange={(e) =>
                                setHeadliner((p) => ({ ...p, slot: e.target.value }))
                              }
                              className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                            />
                          </div>
                        </div>
                      </div>

                      {errors.headliner && (
                        <p className="text-[11px] text-rose-600 font-medium">
                          {errors.headliner}
                        </p>
                      )}

                      <input
                        type="text"
                        placeholder="Headliner bio or image URL (optional)"
                        value={headliner.bio}
                        onChange={(e) =>
                          setHeadliner((p) => ({ ...p, bio: e.target.value }))
                        }
                        className="w-full h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                      />

                      {supporting.map((act, idx) => (
                        <div
                          key={idx}
                          className="pt-2 border-t border-black/6 grid grid-cols-12 gap-2 items-center"
                        >
                          <label className="col-span-2 h-8 rounded-lg border border-black/12 bg-[#F8F5F0] flex items-center justify-center overflow-hidden cursor-pointer text-[10px] font-semibold text-[#6B6B80]">
                            {act.image ? (
                              <img
                                src={act.image}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span>+ Img</span>
                            )}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (!f) return;
                                const r = new FileReader();
                                r.onload = () =>
                                  setSupporting((prev) =>
                                    prev.map((x, i) =>
                                      i === idx
                                        ? { ...x, image: String(r.result || "") }
                                        : x
                                    )
                                  );
                                r.readAsDataURL(f);
                              }}
                            />
                          </label>
                          <input
                            type="text"
                            placeholder="Artist Name"
                            value={act.name}
                            onChange={(e) =>
                              setSupporting((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, name: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-5 h-8 px-2.5 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="Genre / Slot"
                            value={act.role}
                            onChange={(e) =>
                              setSupporting((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, role: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-4 h-8 px-2.5 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setSupporting((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="col-span-1 flex justify-center text-rose-500 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.profiles && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          {ph.profilesTitle || "Speakers / Hosts"}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setProfiles((p) => [
                              ...p,
                              { name: "", role: "", company: "", bio: "", image: "" },
                            ])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add
                        </button>
                      </div>
                      {profiles.map((p, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-[#F8F5F0]/60 border border-black/6 space-y-2"
                        >
                          <div className="flex items-center gap-2.5">
                            <label className="w-11 h-11 rounded-full border border-black/12 bg-white flex items-center justify-center overflow-hidden flex-shrink-0 cursor-pointer text-[10px] font-semibold text-[#6B6B80]">
                              {p.image ? (
                                <img
                                  src={p.image}
                                  alt=""
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Plus className="w-4 h-4" />
                              )}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (!f) return;
                                  const r = new FileReader();
                                  r.onload = () =>
                                    setProfiles((prev) =>
                                      prev.map((x, i) =>
                                        i === idx
                                          ? { ...x, image: String(r.result || "") }
                                          : x
                                      )
                                    );
                                  r.readAsDataURL(f);
                                }}
                              />
                            </label>
                            <div className="flex-1 grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                placeholder="e.g. Speaker / Host Name"
                                value={p.name}
                                onChange={(e) =>
                                  setProfiles((prev) =>
                                    prev.map((x, i) =>
                                      i === idx ? { ...x, name: e.target.value } : x
                                    )
                                  )
                                }
                                className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                              />
                              <input
                                type="text"
                                placeholder="e.g. Role / Title"
                                value={p.role}
                                onChange={(e) =>
                                  setProfiles((prev) =>
                                    prev.map((x, i) =>
                                      i === idx ? { ...x, role: e.target.value } : x
                                    )
                                  )
                                }
                                className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                              />
                            </div>
                            {profiles.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setProfiles((prev) =>
                                    prev.filter((_, i) => i !== idx)
                                  )
                                }
                                className="text-rose-500 cursor-pointer p-1"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="Company / Organization"
                              value={p.company}
                              onChange={(e) =>
                                setProfiles((prev) =>
                                  prev.map((x, i) =>
                                    i === idx ? { ...x, company: e.target.value } : x
                                  )
                                )
                              }
                              className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                            />
                            <input
                              type="text"
                              placeholder="Short bio or session topic"
                              value={p.bio}
                              onChange={(e) =>
                                setProfiles((prev) =>
                                  prev.map((x, i) =>
                                    i === idx ? { ...x, bio: e.target.value } : x
                                  )
                                )
                              }
                              className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.schedule && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Schedule Slots
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setSchedule((p) => [
                              ...p,
                              { time: "", title: "", stage: "" },
                            ])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Slot
                        </button>
                      </div>
                      {schedule.map((s, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            placeholder="e.g. 7:30 PM"
                            value={s.time}
                            onChange={(e) =>
                              setSchedule((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, time: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-3 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="e.g. Opening Session"
                            value={s.title}
                            onChange={(e) =>
                              setSchedule((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, title: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-5 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="e.g. Main Hall"
                            value={s.stage}
                            onChange={(e) =>
                              setSchedule((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, stage: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-3 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              schedule.length > 1 &&
                              setSchedule((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="col-span-1 flex justify-center text-rose-500 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.curriculumSyllabus && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Curriculum Modules
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setCurriculum((p) => [
                              ...p,
                              {
                                module: `Module ${p.length + 1}`,
                                title: "",
                                duration: "",
                              },
                            ])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Module
                        </button>
                      </div>
                      {curriculum.map((m, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            placeholder="Module 1"
                            value={m.module}
                            onChange={(e) =>
                              setCurriculum((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, module: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-3 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="e.g. Core Architecture"
                            value={m.title}
                            onChange={(e) =>
                              setCurriculum((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, title: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-5 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="e.g. 90 mins"
                            value={m.duration}
                            onChange={(e) =>
                              setCurriculum((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, duration: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-3 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              curriculum.length > 1 &&
                              setCurriculum((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="col-span-1 flex justify-center text-rose-500 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.tastingMenu && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Tasting Menu Courses
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setTastingMenu((p) => [
                              ...p,
                              {
                                course: `Course ${p.length + 1}`,
                                title: "",
                                pairing: "",
                              },
                            ])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Course
                        </button>
                      </div>
                      {tastingMenu.map((c, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            placeholder="Starter"
                            value={c.course}
                            onChange={(e) =>
                              setTastingMenu((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, course: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-3 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="e.g. Dish Name"
                            value={c.title}
                            onChange={(e) =>
                              setTastingMenu((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, title: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-5 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="e.g. Pairing"
                            value={c.pairing}
                            onChange={(e) =>
                              setTastingMenu((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, pairing: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-3 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              tastingMenu.length > 1 &&
                              setTastingMenu((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="col-span-1 flex justify-center text-rose-500 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.timedEntrySlots && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Timed Entry Slots
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setTimedEntry((p) => [...p, { slot: "", remaining: "" }])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Slot
                        </button>
                      </div>
                      {timedEntry.map((slot, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            placeholder="e.g. 11:00 AM – 12:00 PM"
                            value={slot.slot}
                            onChange={(e) =>
                              setTimedEntry((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, slot: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-7 h-8 px-2.5 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="number"
                            min="1"
                            placeholder="Spots"
                            value={slot.remaining}
                            onKeyDown={(e) => {
                              if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
                            }}
                            onChange={(e) => {
                              const raw = e.target.value;
                              if (raw !== "" && Number(raw) < 0) return;
                              setTimedEntry((prev) =>
                                prev.map((x, i) =>
                                  i === idx
                                    ? { ...x, remaining: raw }
                                    : x
                                )
                              );
                            }}
                            className="col-span-4 h-8 px-2.5 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              timedEntry.length > 1 &&
                              setTimedEntry((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="col-span-1 flex justify-center text-rose-500 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.stages && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Stages &amp; Zones
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setStages((p) => [...p, { name: "", capacity: "", type: "" }])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Stage
                        </button>
                      </div>
                      {stages.map((stg, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            placeholder="e.g. Main Arena"
                            value={stg.name}
                            onChange={(e) =>
                              setStages((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, name: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-5 h-8 px-2.5 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="e.g. Live AV"
                            value={stg.type}
                            onChange={(e) =>
                              setStages((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, type: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-4 h-8 px-2.5 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="number"
                            min="1"
                            placeholder="Cap"
                            value={stg.capacity}
                            onKeyDown={(e) => {
                              if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
                            }}
                            onChange={(e) => {
                              const raw = e.target.value;
                              if (raw !== "" && Number(raw) < 0) return;
                              setStages((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, capacity: raw } : x
                                )
                              );
                            }}
                            className="col-span-2 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              stages.length > 1 &&
                              setStages((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="col-span-1 flex justify-center text-rose-500 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.merchandisePreorder && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Official Merchandise
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setMerchandise((p) => [
                              ...p,
                              { name: "", price: "", type: "", sizes: "", badge: "", image: "" },
                            ])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Item
                        </button>
                      </div>
                      {merchandise.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-[#F8F5F0]/60 border border-black/6 space-y-2"
                        >
                          <div className="flex items-center gap-2">
                            <label className="w-11 h-11 rounded-lg border border-black/12 bg-white flex items-center justify-center overflow-hidden flex-shrink-0 cursor-pointer text-[#6B6B80]">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt=""
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Plus className="w-4 h-4" />
                              )}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (!f) return;
                                  const r = new FileReader();
                                  r.onload = () =>
                                    setMerchandise((prev) =>
                                      prev.map((x, i) =>
                                        i === idx
                                          ? { ...x, image: String(r.result || "") }
                                          : x
                                      )
                                    );
                                  r.readAsDataURL(f);
                                }}
                              />
                            </label>
                            <div className="flex-1 grid grid-cols-12 gap-2">
                              <input
                                type="text"
                                placeholder="e.g. Tour Hoodie"
                                value={item.name}
                                onChange={(e) =>
                                  setMerchandise((prev) =>
                                    prev.map((x, i) =>
                                      i === idx ? { ...x, name: e.target.value } : x
                                    )
                                  )
                                }
                                className="col-span-6 h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                              />
                              <input
                                type="text"
                                placeholder="e.g. Apparel"
                                value={item.type}
                                onChange={(e) =>
                                  setMerchandise((prev) =>
                                    prev.map((x, i) =>
                                      i === idx ? { ...x, type: e.target.value } : x
                                    )
                                  )
                                }
                                className="col-span-3 h-8 px-2 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                              />
                              <input
                                type="number"
                                min="0"
                                placeholder="Price"
                                value={item.price}
                                onKeyDown={(e) => {
                                  if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
                                }}
                                onChange={(e) => {
                                  const raw = e.target.value;
                                  if (raw !== "" && Number(raw) < 0) return;
                                  setMerchandise((prev) =>
                                    prev.map((x, i) =>
                                      i === idx ? { ...x, price: raw } : x
                                    )
                                  );
                                }}
                                className="col-span-3 h-8 px-2 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                              />
                            </div>
                            {merchandise.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setMerchandise((prev) =>
                                    prev.filter((_, i) => i !== idx)
                                  )
                                }
                                className="text-rose-500 cursor-pointer p-1"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="Sizes (e.g. S · M · L · XL)"
                              value={item.sizes}
                              onChange={(e) =>
                                setMerchandise((prev) =>
                                  prev.map((x, i) =>
                                    i === idx ? { ...x, sizes: e.target.value } : x
                                  )
                                )
                              }
                              className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                            />
                            <input
                              type="text"
                              placeholder="Badge (e.g. Limited Run)"
                              value={item.badge}
                              onChange={(e) =>
                                setMerchandise((prev) =>
                                  prev.map((x, i) =>
                                    i === idx ? { ...x, badge: e.target.value } : x
                                  )
                                )
                              }
                              className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.partnerSponsors && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Partners &amp; Sponsors
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setSponsors((p) => [
                              ...p,
                              { name: "", tier: "Gold", category: "", link: "" },
                            ])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Sponsor
                        </button>
                      </div>
                      {sponsors.map((sp, idx) => (
                        <div key={idx} className="space-y-2 p-2.5 rounded-xl bg-[#F8F5F0]/60 border border-black/6">
                          <div className="grid grid-cols-12 gap-2 items-center">
                            <input
                              type="text"
                              placeholder="e.g. Sponsor Name"
                              value={sp.name}
                              onChange={(e) =>
                                setSponsors((prev) =>
                                  prev.map((x, i) =>
                                    i === idx ? { ...x, name: e.target.value } : x
                                  )
                                )
                              }
                              className="col-span-6 h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                            />
                            <select
                              value={sp.tier}
                              onChange={(e) =>
                                setSponsors((prev) =>
                                  prev.map((x, i) =>
                                    i === idx ? { ...x, tier: e.target.value } : x
                                  )
                                )
                              }
                              className="col-span-5 h-8 px-2 rounded-lg border border-black/12 bg-white text-xs"
                            >
                              <option value="Headline">Headline Partner</option>
                              <option value="Gold">Gold Partner</option>
                              <option value="Silver">Silver Partner</option>
                              <option value="Bronze">Bronze Partner</option>
                            </select>
                            <button
                              type="button"
                              onClick={() =>
                                sponsors.length > 1 &&
                                setSponsors((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="col-span-1 flex justify-center text-rose-500 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="Category (e.g. Beverage Partner)"
                              value={sp.category}
                              onChange={(e) =>
                                setSponsors((prev) =>
                                  prev.map((x, i) =>
                                    i === idx ? { ...x, category: e.target.value } : x
                                  )
                                )
                              }
                              className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                            />
                            <input
                              type="text"
                              placeholder="Website URL (optional)"
                              value={sp.link}
                              onChange={(e) =>
                                setSponsors((prev) =>
                                  prev.map((x, i) =>
                                    i === idx ? { ...x, link: e.target.value } : x
                                  )
                                )
                              }
                              className="h-8 px-2.5 rounded-lg border border-black/12 bg-white text-xs placeholder:text-[#9CA3AF]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.b2bNetworking && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                        B2B Networking
                      </p>
                      <input
                        type="text"
                        placeholder="e.g. Curated 1:1 roundtables & corporate table reservations"
                        value={networkingNote}
                        onChange={(e) => setNetworkingNote(e.target.value)}
                        className="w-full h-9 px-3 rounded-xl border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                      />
                    </div>
                  )}

                  {features.dietaryAndAccessibility && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                        Dietary &amp; Accessibility
                      </p>
                      <input
                        type="text"
                        placeholder="Dietary options (comma separated, e.g. Vegan, Halal, Gluten-Free)"
                        value={dietaryOptionsText}
                        onChange={(e) => setDietaryOptionsText(e.target.value)}
                        className="w-full h-9 px-3 rounded-xl border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                      />
                      <input
                        type="text"
                        placeholder="Accessibility details (e.g. Step-free entry, elevators, hearing loops)"
                        value={accessibilityText}
                        onChange={(e) => setAccessibilityText(e.target.value)}
                        className="w-full h-9 px-3 rounded-xl border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                      />
                    </div>
                  )}

                  {features.donationBasedTickets && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Community Donations
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setDonationTiers((p) => [
                              ...p,
                              { amount: "", label: "", impact: "" },
                            ])
                          }
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Tier
                        </button>
                      </div>
                      {donationTiers.map((d, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="number"
                            min="0"
                            placeholder="₹"
                            value={d.amount}
                            onKeyDown={(e) => {
                              if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
                            }}
                            onChange={(e) => {
                              const raw = e.target.value;
                              if (raw !== "" && Number(raw) < 0) return;
                              setDonationTiers((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, amount: raw } : x
                                )
                              );
                            }}
                            className="col-span-3 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="Label (e.g. Supporter)"
                            value={d.label}
                            onChange={(e) =>
                              setDonationTiers((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, label: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-4 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <input
                            type="text"
                            placeholder="Impact description"
                            value={d.impact}
                            onChange={(e) =>
                              setDonationTiers((prev) =>
                                prev.map((x, i) =>
                                  i === idx ? { ...x, impact: e.target.value } : x
                                )
                              )
                            }
                            className="col-span-4 h-8 px-2 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              donationTiers.length > 1 &&
                              setDonationTiers((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="col-span-1 flex justify-center text-rose-500 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {features.thingsToKnow && (
                    <div className="bg-white p-4 rounded-2xl border border-black/8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                          Things to Know
                        </p>
                        <button
                          type="button"
                          onClick={() => setThingsToKnow((p) => [...p, ""])}
                          className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Rule
                        </button>
                      </div>
                      {thingsToKnow.map((rule, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            placeholder="e.g. Valid government photo ID required at entry"
                            value={rule}
                            onChange={(e) =>
                              setThingsToKnow((prev) =>
                                prev.map((x, i) => (i === idx ? e.target.value : x))
                              )
                            }
                            className="col-span-11 h-8 px-2.5 rounded-lg border border-black/12 text-xs placeholder:text-[#9CA3AF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              thingsToKnow.length > 1 &&
                              setThingsToKnow((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="col-span-1 flex justify-center text-rose-500 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Ticket Tiers */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-black/8 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008A66]">
                      Ticket Tiers *
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setTiers((p) => [
                          ...p,
                          {
                            id: `t-${Date.now()}`,
                            name: "",
                            price: "",
                            quantity: "",
                            description: "",
                          },
                        ]);
                        clearError("tiers");
                      }}
                      className="text-xs font-bold text-[#008A66] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Tier
                    </button>
                  </div>

                  {errors.tiers && (
                    <p className="text-[11px] text-rose-600 font-medium">
                      {errors.tiers}
                    </p>
                  )}

                  {tiers.map((tier) => (
                    <div
                      key={tier.id}
                      className="grid grid-cols-12 gap-2.5 items-center"
                    >
                      <input
                        type="text"
                        placeholder="e.g. General Admission"
                        value={tier.name}
                        onChange={(e) => {
                          setTiers((prev) =>
                            prev.map((t) =>
                              t.id === tier.id ? { ...t, name: e.target.value } : t
                            )
                          );
                          clearError("tiers");
                        }}
                        className="col-span-6 h-9 px-3 rounded-xl border border-black/12 bg-white text-xs font-semibold placeholder:text-[#9CA3AF] placeholder:font-normal"
                      />
                      <input
                        type="number"
                        min="0"
                        placeholder="Price (0 = Free)"
                        value={tier.price}
                        onKeyDown={(e) => {
                          if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
                        }}
                        onChange={(e) => {
                          const raw = e.target.value;
                          if (raw !== "" && Number(raw) < 0) return;
                          setTiers((prev) =>
                            prev.map((t) =>
                              t.id === tier.id ? { ...t, price: raw } : t
                            )
                          );
                        }}
                        className="col-span-3 h-9 px-3 rounded-xl border border-black/12 bg-white text-xs font-mono placeholder:text-[#9CA3AF]"
                      />
                      <input
                        type="number"
                        min="1"
                        placeholder="Qty"
                        value={tier.quantity}
                        onKeyDown={(e) => {
                          if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
                        }}
                        onChange={(e) => {
                          const raw = e.target.value;
                          if (raw !== "" && Number(raw) < 0) return;
                          setTiers((prev) =>
                            prev.map((t) =>
                              t.id === tier.id
                                ? { ...t, quantity: raw }
                                : t
                            )
                          );
                          clearError("tiers");
                        }}
                        className="col-span-2 h-9 px-2.5 rounded-xl border border-black/12 bg-white text-xs font-mono placeholder:text-[#9CA3AF]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          tiers.length > 1 &&
                          setTiers((prev) => prev.filter((t) => t.id !== tier.id))
                        }
                        className="col-span-1 flex items-center justify-center text-rose-500 hover:text-rose-700 cursor-pointer"
                        aria-label="Remove tier"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── STEP 4: PREVIEW & POST ── */}
            {step === 4 && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                <div className="md:col-span-5 bg-white p-4 rounded-2xl border border-black/8 space-y-3">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B6B80]">
                    Event Card Preview
                  </p>
                  <div
                    onClick={(e) => {
                      e.preventDefault();
                      handleOpenPreviewNewTab();
                    }}
                    className="cursor-pointer"
                  >
                    <EventCard {...previewEvent} />
                  </div>
                </div>

                <div className="md:col-span-7 bg-white p-5 rounded-2xl border border-black/8 space-y-4 text-xs">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#008A66]">
                      {
                        EVENT_CATEGORIES.find((c) => c.value === selectedCategory)
                          ?.label
                      }
                    </span>
                    <h4 className="font-display font-bold text-xl text-[#1B1B23] mt-0.5">
                      {previewEvent.name}
                    </h4>
                    <p className="text-xs text-[#6B6B80] mt-1 line-clamp-2">
                      {previewEvent.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[#4A4A58]">
                    <div className="p-3 rounded-xl bg-[#F8F5F0] flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-[#00C896] flex-shrink-0" />
                      <span className="truncate">{formattedPreviewDate}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F5F0] flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#00C896] flex-shrink-0" />
                      <span className="truncate">
                        {previewEvent.venue} · {previewEvent.city}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F5F0] flex items-center gap-2.5">
                      <Ticket className="w-4 h-4 text-[#00C896] flex-shrink-0" />
                      <span>
                        {previewEvent.tiers.length} tier(s) · Starting ₹
                        {previewEvent.minPrice}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F5F0] flex items-center gap-2.5">
                      <Layers className="w-4 h-4 text-[#00C896] flex-shrink-0" />
                      <span>
                        {Object.values(features).filter(Boolean).length} features
                        enabled
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleOpenPreviewNewTab}
                    className="w-full py-3 px-4 rounded-xl bg-[#1B1B23] hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-[#00C896]" />
                    <span>Preview Full Event Details Page (New Tab)</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Fixed Footer Navigation */}
          <div className="px-6 py-4 border-t border-black/8 bg-white flex items-center justify-between gap-3 flex-shrink-0">
            <div>
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrors({});
                    setStep((s) => s - 1);
                  }}
                  className="h-10 px-4 rounded-xl border border-black/10 bg-white hover:bg-neutral-50 text-xs font-bold text-[#1B1B23] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-4 rounded-xl border border-black/10 bg-white hover:bg-neutral-50 text-xs font-semibold text-[#6B6B80] cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handleOpenPreviewNewTab}
                  className="h-10 px-3.5 rounded-xl border border-[#00C896] bg-white hover:bg-[#00C896]/5 text-[#008A66] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Preview Page</span>
                </button>
              )}

              {step > 1 && step < 4 && (
                <button
                  type="button"
                  onClick={() => handlePost(true)}
                  className="h-10 px-3.5 rounded-xl border border-black/10 bg-white hover:bg-neutral-50 text-xs font-bold text-[#1B1B23] cursor-pointer"
                >
                  Save Draft
                </button>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="h-10 px-5 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => handlePost(true)}
                    className="h-10 px-4 rounded-xl border border-black/10 bg-white hover:bg-neutral-50 text-xs font-bold text-[#1B1B23] cursor-pointer"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePost(false)}
                    className="h-10 px-5 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Post Event</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}

export default CreateEventModal;
