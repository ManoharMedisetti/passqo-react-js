# PassQo Unified Design System Specification

> **Version:** 2.0.0  
> **Aesthetic Philosophy:** *Apple Liquid Glass* meets warm editorial print.  
> **Base Theme:** Light Editorial Surface (`#F5F0EB`) with crisp high-contrast Charcoal ink (`#1B1B23`) and Passqo Hot Pink accent (`#FF4E7A`). PassQo is intentionally designed without a dark mode to preserve its warm physical ticket/magazine tactile feel.

---

## Table of Contents
1. [Design Principles & Foundations](#1-design-principles--foundations)
2. [Typography Hierarchy](#2-typography-hierarchy)
3. [Color Tokens & Category Palette](#3-color-tokens--category-palette)
4. [Elevation, Glassmorphism & Shadows](#4-elevation-glassmorphism--shadows)
5. [Border Radii & Geometry](#5-border-radii--geometry)
6. [Spacing Grid & Layout Breakpoints](#6-spacing-grid--layout-breakpoints)
7. [Motion Physics & Animation Specs](#7-motion-physics--animation-specs)
8. [Component Blueprints & Reference Implementations](#8-component-blueprints--reference-implementations)
9. [Accessibility & Micro-Interactions](#9-accessibility--micro-interactions)

---

## 1. Design Principles & Foundations

| Principle | Core Concept | Developer Implementation |
| :--- | :--- | :--- |
| **Warm Physicality** | Digital surfaces should feel like physical high-grade paper, cards, and tickets. | Base background is `#F5F0EB` (Warm Sand), never `#FFFFFF` or cold `#F3F4F6`. |
| **Specular Optics** | Overlapping sheets distort and capture light like polished Apple Liquid Glass. | `backdrop-blur-2xl backdrop-saturate-180 bg-white/80 border border-white/60`. |
| **60-30-10 Rule** | 60% Warm Sand canvas, 30% crisp white frosted cards, 10% electric Passqo Pink CTA. | Reserve `#FF4E7A` strictly for primary actions, active states, and prices. |
| **Zero Hard Cuts** | Carousels, ambient glows, and cards feather smoothly into the background. | Radial and linear gradient alpha masks (`mask-image`) instead of sharp clipping. |
| **Tactile Spring Physics** | Every interactive element responds with organic weight and spring rebound. | Framer Motion springs (`stiffness: 450, damping: 25`, `whileTap: { scale: 0.95 }`). |

---

## 2. Typography Hierarchy

PassQo uses a tri-font typography stack configured in `tailwind.config.js`:

```javascript
fontFamily: {
  display: ["'Cabinet Grotesk'", "var(--font-manrope)", "sans-serif"],
  sans: ["var(--font-manrope)", "system-ui", "-apple-system", "sans-serif"],
  label: ["var(--font-inter)", "system-ui", "sans-serif"],
}
```

### Font Roles
- **Display (`Cabinet Grotesk`)**: Hero headers, carousel section titles, prominent price tags, modal titles. Features bold geometric architecture with tight tracking (`-0.01em` to `-0.02em`).
- **Body / Sans (`Manrope`)**: Primary interface typography, body copy, event metadata, input fields, navigation labels, and table content.
- **Label / Numerical (`Inter`)**: Badges, currency tags, countdown numbers, timestamps, ticket counts, and small uppercase labels.

### Type Scale Reference

| Level | Tailwind Class | Font Size | Line Height | Tracking | Weight | Typical Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display 1** | `text-3xl sm:text-4xl lg:text-[44px]` | 30px – 44px | 1.12 | `-0.02em` | 800 / 900 | Hero event headline |
| **Section Title** | `text-xl sm:text-2xl lg:text-[32px]` | 20px – 32px | 1.20 | `-0.015em`| 700 / 800 | Carousel headings (`#FF4E7A`) |
| **Modal Header** | `text-2xl sm:text-[28px]` | 24px – 28px | 1.25 | `-0.01em` | 700 | Search & Auth modal titles |
| **Card Title** | `text-base sm:text-lg` | 16px – 18px | 1.30 | `-0.01em` | 700 | Event card names |
| **Subheading** | `text-sm sm:text-base` | 14px – 16px | 1.40 | `0` | 600 | Feature sections, subtitle copy |
| **Body Large** | `text-sm sm:text-[15px]` | 14px – 15px | 1.50 | `0` | 500 | Event descriptions, buyer info |
| **Body Regular**| `text-xs sm:text-sm` | 12px – 14px | 1.45 | `0` | 400 / 500 | Venue lines, input placeholder |
| **Caption / Meta** | `text-[11px] sm:text-xs` | 11px – 12px | 1.35 | `0.01em` | 500 / 600 | Dates, attendee counts, helpers |
| **Micro Badge** | `text-[9px] sm:text-[10px]` | 9px – 10px | 1.20 | `0.02em` | 700 / 800 | Badges (`On-Chain`, `Selling Fast`) |

---

## 3. Color Tokens & Category Palette

### Core Palette

```css
/* Canvas Surfaces */
--background: #F5F0EB;              /* Base Warm Sand Canvas */
--surface-card: rgba(255, 255, 255, 0.85); /* Frosted Glass Surface */
--surface-pure: #FFFFFF;            /* Solid Elevated Card / Modal */
--surface-modal: #F8F5F0;           /* Soft Modal Internal Background */

/* Brand Primaries */
--passqo-pink: #FF4E7A;             /* Electric Hot Pink (Primary Brand & CTA) */
--passqo-pink-hover: #E03A64;       /* Primary Hover State */
--passqo-pink-active: #D4537E;      /* Primary Active State */
--passqo-pink-soft: #FFF0F5;        /* Pink Tint Fill (Badges, selections) */
--passqo-pink-border: #FFD5E0;      /* Pink Soft Outline */

/* Organiser Brand Accents */
--organizer-blue: #0284C7;          /* Sky Blue (Organiser Portal Accent) */
--organizer-blue-hover: #0EA5E9;    /* Organiser Hover */
--organizer-blue-soft: #E0F2FE;     /* Organiser Subtle Fill */

/* Neutrals (Ink Stack) */
--ink-primary: #1B1B23;             /* Primary Ink / Charcoal */
--ink-secondary: #4B4B5A;           /* Supporting Metadata */
--ink-muted: #756C84;               /* Helper Text / Placeholders */
--ink-subtle: #8C8C9E;              /* Icon Strokes / Inactive Tabs */
--ink-divider: rgba(0, 0, 0, 0.06); /* Clean Card Dividers */

/* Semantic Accents */
--accent-teal: #00C896;             /* Web3 / On-Chain / Success */
--accent-amber: #FFB020;            /* Featured / Selling Fast Flame */
--accent-red: #EF4444;              /* Errors & Destructive Actions */
```

### Event Category Visual Matrix

Every category in PassQo possesses a coordinated badge glow, gradient border, and thematic tint:

| Category Key | Label | Gradient Hover / Active | Glow Shadow | Icon / Image Asset |
| :--- | :--- | :--- | :--- | :--- |
| `MUSIC_ENTERTAINMENT` | Music and Entertainment | `from-[#FFE4EC] to-white` | `shadow-[0_4px_14px_rgba(255,78,122,0.18)]` | `/images/categories/icons/music-entertainment.webp` |
| `BUSINESS` | Business | `from-[#DBEAFE] to-white` | `shadow-[0_4px_14px_rgba(59,130,246,0.18)]` | `/images/categories/icons/business.webp` |
| `EDUCATION` | Education | `from-[#D1FAE5] to-white` | `shadow-[0_4px_14px_rgba(16,185,129,0.18)]` | `/images/categories/icons/education.webp` |
| `HEALTH_WELLNESS` | Health and Wellness | `from-[#EDE9FE] to-white` | `shadow-[0_4px_14px_rgba(139,92,246,0.18)]` | `/images/categories/icons/health and wellness.png` |
| `FOOD_DRINK` | Food and Drink | `from-[#FEF3C7] to-white` | `shadow-[0_4px_14px_rgba(245,158,11,0.18)]` | `/images/categories/icons/food-drink.webp` |
| `SPORTS` | Sport | `from-[#FFE4E6] to-white` | `shadow-[0_4px_14px_rgba(244,63,94,0.18)]` | `/images/categories/icons/sports.webp` |
| `VIRTUAL` | Virtual | `from-[#CFFAFE] to-white` | `shadow-[0_4px_14px_rgba(6,182,212,0.18)]` | `/images/categories/icons/virtual.webp` |
| `EXHIBITIONS` | Exhibitions | `from-[#FCE7F3] to-white` | `shadow-[0_4px_14px_rgba(236,72,153,0.18)]` | `/images/categories/icons/exhibitions.webp` |
| `COMMUNITY` | Community | `from-[#E0E7FF] to-white` | `shadow-[0_4px_14px_rgba(99,102,241,0.18)]` | `/images/categories/icons/community.webp` |

---

## 4. Elevation, Glassmorphism & Shadows

### Liquid Glass Signature Token
Used on the sticky Navbar, floating Quest Pill, and Bottom Navigation Capsule:
```css
.liquid-glass-surface {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(24px) saturate(190%) contrast(92%);
  -webkit-backdrop-filter: blur(24px) saturate(190%) contrast(92%);
  border: 1px solid rgba(255, 255, 255, 0.75);
  box-shadow: 
    0 8px 32px 0 rgba(0, 0, 0, 0.08),
    inset 0 1px 1.5px 0 rgba(255, 255, 255, 0.85);
}
```

### Shadow Token Scale
- **`shadow-2xs`**: `0 1px 2px 0 rgb(0 0 0 / 0.04)` — Small filter chips, letter scrubbers.
- **`shadow-xs`**: `0 1px 3px 0 rgb(0 0 0 / 0.06)` — Standard interactive buttons.
- **`shadow-sm`**: `0 2px 8px 0 rgb(0 0 0 / 0.08)` — Search bar, elevated category pills.
- **`shadow-md`**: `0 4px 16px 0 rgb(0 0 0 / 0.10)` — Hovering event cards, chevron buttons.
- **`shadow-lg`**: `0 8px 32px 0 rgb(0 0 0 / 0.12)` — Bottom navigation capsules, floating drawers.
- **`shadow-xl`**: `0 24px 64px 0 rgb(0 0 0 / 0.20)` — Central floating search & auth modals.
- **`shadow-cta`**: `0 6px 22px rgba(255, 78, 122, 0.38)` — Electric hot pink CTA action buttons.

---

## 5. Border Radii & Geometry

PassQo follows an expansive rounded hierarchy that softens dense information cards:

| Token | CSS Value | Usage Guidelines |
| :--- | :--- | :--- |
| **`rounded-full`** | `9999px` | Buttons, CTAs, Location Pill, search triggers, badges, navigation pills. |
| **`rounded-[32px]`**| `32px` | Central floating Desktop Search Modal, Hero media container. |
| **`rounded-3xl`** | `24px` | Event Card outer container, Ticket Modal, Attendee detail cards. |
| **`rounded-2xl`** | `16px` | Category cards, dropdown menus, photo galleries, step cards. |
| **`rounded-xl`** | `12px` | Input text fields, table rows, individual attendee inputs. |
| **`rounded-lg`** | `8px` | Small micro-tooltips, checkbox boxes, date badges. |

---

## 6. Spacing Grid & Layout Breakpoints

### 4px Base Spacing Grid
All paddings, margins, gaps, and heights snap strictly to the 4px grid:

| Step | Rem | Pixels | Common Usage |
| :--- | :--- | :--- | :--- |
| `0.5` | `0.125rem` | 2px | Micro badge padding |
| `1` | `0.25rem` | 4px | Small icon gaps, dot margins |
| `1.5` | `0.375rem` | 6px | Tight pill padding (`py-1.5`) |
| `2` | `0.5rem` | 8px | Button gaps, tag spacing |
| `2.5` | `0.625rem` | 10px | Mobile gap between navigation pills |
| `3` | `0.75rem` | 12px | Standard mobile padding |
| `4` | `1rem` | 16px | Card internal padding |
| `5` | `1.25rem` | 20px | Section row gaps |
| `6` | `1.5rem` | 24px | Modal outer padding |
| `8` | `2rem` | 32px | Desktop section gaps |
| `12` | `3rem` | 48px | Hero vertical spacing |

### Responsive Breakpoints

```javascript
screens: {
  xs: "375px",    // Compact phone (iPhone SE / mini)
  sm: "640px",    // Tablet portrait / large phone
  md: "768px",    // Tablet landscape / Navbar layout switch
  lg: "1024px",   // Laptop / Desktop cards row (BottomNav hides here)
  xl: "1280px",   // Standard desktop content container max-w-[1280px]
  "2xl": "1536px",// Widescreen monitor
}
```

#### Special Sub-Breakpoints
- **`< 370px`**: Ultra-compact mobile. Bottom navigation hides the second action pill, displaying **only the first navigation pill** centered.
- **`md (768px)`**: Desktop navbar switches from compact mobile logo to full horizontal search pill + Create Event / Become an organizer button + NavUser profile.

---

## 7. Motion Physics & Full-App Animation Architecture

PassQo standardizes all interactive transitions on real-world spring physics via Framer Motion. Elements never move with linear robotic curves; damping and stiffness ensure tactile luxury and instant responsiveness.

### Core Spring Physics Presets

```javascript
// 1. TACTILE BUTTONS & CHIPS (Crisp, snappy, zero overshoot)
export const SPRING_TACTILE = {
  type: "spring",
  stiffness: 450,
  damping: 25,
  mass: 0.8,
};

// 2. LIQUID MODALS & SEARCH DIALOGS (Smooth cinematic expansion)
export const SPRING_LIQUID_MODAL = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.75,
};

// 3. MORPHING CAROUSEL PILL DOTS (Fluid stretch & shrink)
export const SPRING_CAROUSEL_DOT = {
  type: "spring",
  stiffness: 480,
  damping: 30,
};

// 4. SIDEBAR & DRAWER SLIDES (Profile & Organizer Drawers)
export const SPRING_DRAWER = {
  type: "spring",
  stiffness: 350,
  damping: 32,
  mass: 0.8,
};

// 5. FLOATING BOTTOM NAV (Gentle float-in from bottom)
export const SPRING_BOTTOM_NAV = {
  type: "spring",
  stiffness: 320,
  damping: 26,
};
```

### Complete Breakdown By Screen and Section

#### 1. Hero Section Animations (`HeroCarousel.jsx`, `HeroBg`)
- **Atmospheric Blurred Ambient Backdrop**: Crossfades softly (`opacity: 0 → 1`) when active hero slide rotates. On mobile, full-bleed hero image with black/50 overlay creates deep immersion.
- **Auto-Advance Timer**: Automatically advances slides on a 6000ms loop; pauses smoothly on user hover.
- **Hero Badges**: "Selling Fast" flame badge has active `animate-pulse` on the `Flame` SVG; on-chain badge has high-contrast teal ring with backdrop blur.
- **Hero CTA Button**: `whileHover={{ scale: 1.04, x: 2 }}`, `whileTap={{ scale: 0.94 }}` with spring physics.

#### 2. Carousel Horizontal Tracks & Pagination (`Carousel.jsx`)
- **Smooth Momentum Track**: Uses `el.scrollBy({ left: dir * clientWidth, behavior: "smooth" })` paired with `snap-x snap-mandatory`.
- **Card Hover Lift**: Individual carousel cards float up by 4px (`whileHover={{ y: -4 }}`) with `SPRING_TACTILE`.
- **Morphing Pagination Indicator**: Active dot expands in width from `6px` to `22px` (`animate={{ width: active ? 22 : 6, backgroundColor: active ? "#FF4E7A" : "rgba(27,27,35,0.22)" }}`) using `SPRING_CAROUSEL_DOT`.
- **Navigation Arrows**: 28px/32px circular buttons scale smoothly on hover (`whileHover={{ scale: 1.1 }}`, `whileTap={{ scale: 0.9 }}`).

#### 3. Searchbar Across All Screens (`Navbar.jsx`, `SearchModal.jsx`)
- **Sticky Navbar Shrink**: On page scroll (`scrollY > 20`), navbar transitions seamlessly from tall transparent hero state to compact frosted glass (`h-12 → h-9.5`, `duration-300 ease-out`).
- **Animated Search Placeholder Ticker**: Search prompt text slides up and out on a 3200ms timer (`initial={{ opacity: 0, y: 7 }}`, `animate={{ opacity: 1, y: 0 }}`, `exit={{ opacity: 0, y: -7 }}`).
- **Desktop Search Modal Dialog**: Frosted glass backdrop (`bg-black/60 backdrop-blur-md`) fades in, while the floating central card scales smoothly from center (`scale: 0.95 → 1`, `y: 20 → 0`) using `SPRING_LIQUID_MODAL`.
- **Mobile Search Sheet**: Full-height drawer pinned at top and bottom with instant touch-scroll container.

#### 4. Category Section Animations (`HomePage.jsx`, `SearchModal.jsx`)
- **Category Background Bloom**: Hovering over category pills triggers a category-branded radial gradient (Music `#FFE4EC`, Business `#DBEAFE`, Education `#D1FAE5`, Food `#FEF3C7`, Health `#EDE9FE`).
- **Ambient Shadow Glow**: Adds colored drop-shadow on card hover (`group-hover:shadow-[0_8px_20px_rgba(...)]`).
- **3D Asset Micro-Lift**: High-resolution 3D asset subtly translates upwards (`translate-y-[-3px]`).
- **Selection Ring**: Active selection adds an animated double ring (`ring-2 ring-primary/30`).

#### 5. Event Cards & Media Matrix (`EventCard.jsx`)
- **Card Elevation**: Container smoothly lifts 4px on hover (`hover:-translate-y-1 transition-all duration-300 ease-out`) with shadow expansion.
- **Cinematic Image Zoom**: Event photo slowly zooms in (`group-hover:scale-106 transition-transform duration-700 ease-out`).
- **Wishlist Heart Pop**: Tactile spring bounce when bookmarking (`whileHover={{ scale: 1.15 }}`, `whileTap={{ scale: 0.80 }}`).
- **Flame Urgency Badge**: `animate-pulse` on SVG flame icon with glassmorphism backdrop.

#### 6. Sidebars & Drawers (`ProfileSidebarMenu.jsx`, `OrganizerSidebar.jsx`)
- **Right Profile Drawer**: Wrapped in `<AnimatePresence>` sliding in from `x: "100%"` to `x: 0` via `SPRING_DRAWER` with `will-change-transform`.
- **Left Organizer Drawer**: Mobile navigation slides from `x: "-100%"` to `x: 0`.
- **Backdrop Blur Fade**: Black 50% backdrop fades (`opacity: 0 → 1` over 0.28s `easeOut`).
- **Scroll Lock**: Document body `overflow: hidden` and `touch-action: none` while drawer is active.

#### 7. Floating Bottom Navigation (`BottomNav.jsx`)
- **Capsule Entry**: Floats up from bottom of screen (`initial={{ y: 70, opacity: 0 }}`, `animate={{ y: 0, opacity: 1 }}`) with `SPRING_BOTTOM_NAV`.
- **Active Tab Gradient Bloom**: Selected tab fills with vivid gradient (`from-[#FF4E7A] to-[#E11D48]`) and colored drop shadow (`shadow-[0_2px_10px_rgba(225,29,72,0.3)]`).
- **Tap Feedback**: `active:scale-95` tactile depression.
- **Role Transformation**: Morphing secondary button from "Become an organizer" to "Create Event" for organizers.

---

## 8. Component Blueprints & Reference Implementations

### A. Primary CTA Button (Electric Pink)
```jsx
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 450, damping: 25 }}
  className="
    inline-flex items-center justify-center gap-2
    bg-[#FF4E7A] hover:bg-[#e03d67] text-white
    font-label font-bold text-xs sm:text-sm md:text-base
    px-6 sm:px-7 py-3 sm:py-3.5 rounded-full
    shadow-[0_6px_22px_rgba(255,78,122,0.38)]
    transition-colors duration-150 cursor-pointer select-none
    focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4E7A]/50 focus-visible:ring-offset-2
  "
>
  <span>Book passes</span>
  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
</motion.button>
```

### B. Double-Pill Floating Bottom Navigation
```jsx
<motion.div
  id="bottom-nav-bar"
  initial={{ y: 70, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ type: "spring", stiffness: 320, damping: 26 }}
  className="fixed bottom-4 sm:bottom-6 inset-x-0 z-[90] flex items-center justify-center gap-2.5 sm:gap-3.5 px-3 sm:px-4 pointer-events-none lg:hidden select-none pb-[env(safe-area-inset-bottom)]"
>
  {/* PILL 1: Navigation Glass Capsule */}
  <nav className="
    pointer-events-auto flex items-center justify-between
    h-[52px] sm:h-[56px] w-full max-w-[250px] xs:max-w-[270px] sm:max-w-[310px] p-1.5
    bg-white/90 backdrop-blur-2xl border border-white/80 rounded-full
    shadow-[0_8px_30px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(255,255,255,0.8)]
  ">
    {/* Home · Search · Passes */}
  </nav>

  {/* PILL 2: Action Button (Hidden on screens < 370px) */}
  <motion.div
    whileTap={{ scale: 0.94 }}
    whileHover={{ scale: 1.02 }}
    className="pointer-events-auto flex-shrink-0 hidden min-[370px]:block"
  >
    <Link
      to={isOrganizer ? "/organizer/events/new" : "/organizer"}
      className="
        h-[52px] sm:h-[56px] px-3.5 sm:px-4.5 flex items-center justify-center gap-1.5
        bg-gradient-to-r from-[#FF4E7A] to-[#E11D48] text-white font-label font-bold text-xs
        rounded-full shadow-[0_6px_20px_rgba(255,78,122,0.35)] border border-white/25
      "
    >
      <Plus className="w-3.5 h-3.5 stroke-[2.8]" />
      <span>{isOrganizer ? "Create Event" : "Become an organizer"}</span>
    </Link>
  </motion.div>
</motion.div>
```

### C. Carousel Header & Liquid Pagination
```jsx
{/* Header Row */}
<div className="flex items-center justify-between gap-3">
  <h2 className="font-display font-bold text-xl sm:text-2xl md:text-3xl lg:text-[32px] text-[#FF4E7A]">
    {title}
  </h2>
  <div className="flex items-center gap-2.5 sm:gap-4 flex-shrink-0">
    <Link to={seeAllHref} className="text-xs sm:text-sm font-bold text-[#FF4E7A] hover:text-[#e03d67]">
      See all
    </Link>
    {/* Hidden on mobile/tablets where swipe is native; visible on desktop */}
    <div className="hidden lg:flex items-center gap-1.5">
      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => scroll(-1)}>
        <ChevronLeft className="w-4 h-4" />
      </motion.button>
      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => scroll(1)}>
        <ChevronRight className="w-4 h-4" />
      </motion.button>
    </div>
  </div>
</div>

{/* Liquid Spring Morphing Dots */}
<div className="flex items-center justify-center gap-1.5 pt-2" role="tablist">
  {Array.from({ length: pages }, (_, i) => (
    <motion.button
      key={i}
      onClick={() => goTo(i)}
      whileHover={{ scale: 1.25 }}
      whileTap={{ scale: 0.85 }}
      animate={{
        width: i === page ? 22 : 6,
        backgroundColor: i === page ? "#FF4E7A" : "rgba(27, 27, 35, 0.22)",
      }}
      transition={{ type: "spring", stiffness: 480, damping: 30 }}
      className="h-1.5 rounded-full cursor-pointer focus:outline-none"
    />
  ))}
</div>
```

---

## 9. Accessibility & Micro-Interactions

### Accessibility Support Tokens
- **High Contrast (`html.a11y-high-contrast`)**: Applies CSS filter `contrast(1.25) saturate(1.15)`.
- **Large Text (`html.a11y-large-text`)**: Increases base root font size to `112.5%`.
- **Reduced Motion (`html.a11y-reduced-motion` or `prefers-reduced-motion`)**: Forces animation duration to `0.01ms`, replacing transforms with gentle 150ms opacity fades.
- **Accessible Focus Ring**: `focus-visible:ring-2 focus-visible:ring-[#FF4E7A] focus-visible:ring-offset-2`.
- **Minimum Tap Target**: Minimum `44px × 44px` click area across all mobile inputs and icon buttons.
