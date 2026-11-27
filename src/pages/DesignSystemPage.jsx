import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Heart, Search, X, ChevronRight, ChevronLeft, Sparkles, Flame, ShieldCheck, Home, Ticket } from "lucide-react";
import { SubPageHeader } from "@/components/ui/SubPageHeader";

const CATEGORIES = [
  { key: "MUSIC_ENTERTAINMENT", label: "Music & Entertainment", icon: "/images/categories/icons/music-entertainment.webp", glow: "rgba(255, 78, 122, 0.22)", accent: "#FF4E7A" },
  { key: "HEALTH_WELLNESS", label: "Health & Wellness", icon: "/images/categories/icons/health and wellness.png", glow: "rgba(139, 92, 246, 0.22)", accent: "#8B5CF6" },
  { key: "BUSINESS", label: "Business & Networking", icon: "/images/categories/icons/business.webp", glow: "rgba(59, 130, 246, 0.22)", accent: "#3B82F6" },
  { key: "FOOD_DRINK", label: "Food & Drinks", icon: "/images/categories/icons/food-drink.webp", glow: "rgba(245, 158, 11, 0.22)", accent: "#F59E0B" },
  { key: "SPORTS", label: "Sports & Fitness", icon: "/images/categories/icons/sports.webp", glow: "rgba(244, 63, 94, 0.22)", accent: "#F43F5E" },
  { key: "COMMUNITY", label: "Community & Culture", icon: "/images/categories/icons/community.webp", glow: "rgba(99, 102, 241, 0.22)", accent: "#6366F1" },
  { key: "EDUCATION", label: "Education & Learning", icon: "/images/categories/icons/education.webp", glow: "rgba(16, 185, 129, 0.22)", accent: "#10B981" },
  { key: "VIRTUAL", label: "Virtual & Metaverse", icon: "/images/categories/icons/virtual.webp", glow: "rgba(6, 182, 212, 0.22)", accent: "#06B6D4" },
  { key: "EXHIBITIONS", label: "Art & Exhibitions", icon: "/images/categories/icons/exhibitions.webp", glow: "rgba(236, 72, 153, 0.22)", accent: "#EC4899" },
];

export function DesignSystemPage() {
  const [copiedHex, setCopiedHex] = useState(null);
  const [simWidth, setSimWidth] = useState(390);
  const [isOrganizerSim, setIsOrganizerSim] = useState(false);
  const [simTab, setSimTab] = useState("home");

  // Live Motion Playground States
  const [demoDot, setDemoDot] = useState(0);
  const [demoHeart, setDemoHeart] = useState(false);
  const [demoDrawerOpen, setDemoDrawerOpen] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  const DEMO_PROMPTS = [
    "Search events, artists, venues…",
    "Search gigs & concerts in Dublin…",
    "Search comedy, festivals, nightlife…",
    "Search exhibitions & workshops…",
    "Search weekend plans near you…",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % DEMO_PROMPTS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [DEMO_PROMPTS.length]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedHex(text);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F5F0EB] text-[#1B1B23] font-sans antialiased pb-32">
      <SubPageHeader title="PassQo Design System" backTo="/" />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF4E7A]">Design Tokens & Architecture</span>
            <h1 className="font-display font-black text-4xl sm:text-6xl text-[#1B1B23] tracking-tight leading-none">
              PassQo System Design
            </h1>
            <p className="font-sans text-sm sm:text-base text-[#4B4B5A] leading-relaxed pt-1">
              Tactile editorial warmth meets Apple Liquid Glass optics. Built with Framer Motion spring physics, Lucide React iconography, and custom 3D assets.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1.5 rounded-full bg-white text-xs font-mono font-semibold text-[#1B1B23] border border-black/5 shadow-2xs">#F5F0EB Canvas</span>
            <span className="px-3 py-1.5 rounded-full bg-[#FF4E7A] text-xs font-mono font-bold text-white shadow-xs">#FF4E7A Primary</span>
            <span className="px-3 py-1.5 rounded-full bg-[#0284C7] text-xs font-mono font-bold text-white shadow-xs">#0284C7 Organiser</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 space-y-20">

        {/* 01. PALETTE TOKENS (IN-APP PRODUCTION COLORS) */}
        <section id="colors" className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF4E7A]">01 / Palette Tokens</span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1B1B23]">Colors Used in App</h2>
            </div>
            <span className="text-xs font-mono text-[#756C84]">Exact Codebase Tokens & Frequency</span>
          </div>

          {/* In-App Production Token Table */}
          <div className="bg-white rounded-3xl border border-black/5 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-black/5 border-b border-black/10 font-display font-bold text-[#1B1B23]">
                  <tr>
                    <th className="py-3 px-5">Role / Token</th>
                    <th className="py-3 px-5">Exact Hex Value</th>
                    <th className="py-3 px-5">Codebase Frequency</th>
                    <th className="py-3 px-5">Actual In-App UI Usage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 font-sans">
                  <tr className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#1B1B23] flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#FF4E7A] inline-block shadow-xs"></span>
                      Primary Flamingo Pink
                    </td>
                    <td className="py-3.5 px-5 font-mono">
                      <span className="cursor-pointer text-[#FF4E7A] font-bold hover:underline" onClick={() => copyToClipboard('#FF4E7A')}>#FF4E7A</span>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-[#FF4E7A] font-bold">502 occurrences</td>
                    <td className="py-3.5 px-5 text-[#756C84]">
                      Primary CTA buttons, active bottom navigation pill, "Happening near you" headline, wishlist heart fill, price badges, logo accent.
                    </td>
                  </tr>

                  <tr className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#1B1B23] flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#E11D48] inline-block shadow-xs"></span>
                      Rose / Cherry Endpoint
                    </td>
                    <td className="py-3.5 px-5 font-mono">
                      <span className="cursor-pointer text-[#E11D48] font-bold hover:underline" onClick={() => copyToClipboard('#E11D48')}>#E11D48</span>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-[#1B1B23] font-bold">In gradients</td>
                    <td className="py-3.5 px-5 text-[#756C84]">
                      Linear gradient endpoint (<code className="bg-black/5 px-1 rounded">from-[#FF4E7A] to-[#E11D48]</code>) on CTAs, organizer pills, and active states.
                    </td>
                  </tr>

                  <tr className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#1B1B23] flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#1B1B23] inline-block shadow-xs"></span>
                      Signature Slate Black
                    </td>
                    <td className="py-3.5 px-5 font-mono">
                      <span className="cursor-pointer text-[#1B1B23] font-bold hover:underline" onClick={() => copyToClipboard('#1B1B23')}>#1B1B23</span>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-[#1B1B23] font-bold">394 occurrences</td>
                    <td className="py-3.5 px-5 text-[#756C84]">
                      Primary display headlines, high-contrast dark buttons ("Launch App", "Sign In"), bottom sheet frame, phone bezel.
                    </td>
                  </tr>

                  <tr className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#1B1B23] flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#64748B] inline-block shadow-xs"></span>
                      Slate Metadata & Icons
                    </td>
                    <td className="py-3.5 px-5 font-mono">
                      <span className="cursor-pointer text-[#64748B] font-bold hover:underline" onClick={() => copyToClipboard('#64748B')}>#64748B</span>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-[#1B1B23] font-bold">131 occurrences</td>
                    <td className="py-3.5 px-5 text-[#756C84]">
                      Secondary labels, inactive bottom navigation icons ("Search", "Passes"), event location & date text.
                    </td>
                  </tr>

                  <tr className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#1B1B23] flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#F5F0EB] border border-black/20 inline-block shadow-xs"></span>
                      Warm Cream App Canvas
                    </td>
                    <td className="py-3.5 px-5 font-mono">
                      <span className="cursor-pointer text-[#1B1B23] font-bold hover:underline" onClick={() => copyToClipboard('#F5F0EB')}>#F5F0EB</span>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-[#1B1B23] font-bold">33 occurrences</td>
                    <td className="py-3.5 px-5 text-[#756C84]">
                      Official PassQo light-first app background canvas. Soft, organic warm paper tone instead of sterile white.
                    </td>
                  </tr>

                  <tr className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#1B1B23] flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#EDE8E1] border border-black/20 inline-block shadow-xs"></span>
                      Warm Sand Cards & Bezel
                    </td>
                    <td className="py-3.5 px-5 font-mono">
                      <span className="cursor-pointer text-[#1B1B23] font-bold hover:underline" onClick={() => copyToClipboard('#EDE8E1')}>#EDE8E1</span> / <span className="cursor-pointer text-[#1B1B23] font-bold hover:underline" onClick={() => copyToClipboard('#EDE8E2')}>#EDE8E2</span>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-[#1B1B23] font-bold">96 occurrences</td>
                    <td className="py-3.5 px-5 text-[#756C84]">
                      Elevated card borders, simulator device mockup container, category card outer track.
                    </td>
                  </tr>

                  <tr className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#1B1B23] flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#00C896] inline-block shadow-xs"></span>
                      Electric Teal (Verified)
                    </td>
                    <td className="py-3.5 px-5 font-mono">
                      <span className="cursor-pointer text-[#00C896] font-bold hover:underline" onClick={() => copyToClipboard('#00C896')}>#00C896</span>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-[#00C896] font-bold">48 occurrences</td>
                    <td className="py-3.5 px-5 text-[#756C84]">
                      Blockchain "On-Chain Verified" badge, transfer ripples, success confirmations, green status dots.
                    </td>
                  </tr>

                  <tr className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#1B1B23] flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#FFB020] inline-block shadow-xs"></span>
                      Urgency Amber / Gold
                    </td>
                    <td className="py-3.5 px-5 font-mono">
                      <span className="cursor-pointer text-[#FFB020] font-bold hover:underline" onClick={() => copyToClipboard('#FFB020')}>#FFB020</span>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-[#B86B0A] font-bold">35 occurrences</td>
                    <td className="py-3.5 px-5 text-[#756C84]">
                      "Selling Fast" flame badge, urgency banner background, star reviews, referral rewards.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Primary */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-black/5 hover:shadow-md transition-shadow flex flex-col">
              <div className="bg-[#FF4E7A] p-6 text-white flex flex-col justify-between h-44 cursor-pointer" onClick={() => copyToClipboard("#FF4E7A")}>
                <div className="flex items-center justify-between">
                  <span className="font-display font-black text-xl tracking-tight">Primary</span>
                  <span className="font-mono text-xs font-bold opacity-90">#FF4E7A</span>
                </div>
                <div className="text-[11px] opacity-90 font-sans font-medium">Flamingo Pink · 502x in App Codebase</div>
              </div>
              <div className="h-14 flex w-full">
                {["#3D0014", "#700025", "#A30536", "#E11D48", "#FF4E7A", "#FF85A5", "#FFE4EC", "#FFF5F8"].map((hex) => (
                  <div key={hex} style={{ backgroundColor: hex }} onClick={() => copyToClipboard(hex)} className="flex-1 cursor-pointer hover:opacity-80 transition-opacity" title={hex} />
                ))}
              </div>
            </div>

            {/* Secondary */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-black/5 hover:shadow-md transition-shadow flex flex-col">
              <div className="bg-[#00C896] p-6 text-white flex flex-col justify-between h-44 cursor-pointer" onClick={() => copyToClipboard("#00C896")}>
                <div className="flex items-center justify-between">
                  <span className="font-display font-black text-xl tracking-tight">Secondary</span>
                  <span className="font-mono text-xs font-bold opacity-90">#00C896</span>
                </div>
                <div className="text-[11px] opacity-90 font-sans font-medium">Electric Teal · On-Chain Verified & Trust</div>
              </div>
              <div className="h-14 flex w-full">
                {["#002E1B", "#005C36", "#008A52", "#00C896", "#33D3AB", "#80E5CC", "#CCF5EB", "#F0FDF9"].map((hex) => (
                  <div key={hex} style={{ backgroundColor: hex }} onClick={() => copyToClipboard(hex)} className="flex-1 cursor-pointer hover:opacity-80 transition-opacity" title={hex} />
                ))}
              </div>
            </div>

            {/* Tertiary */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-black/5 hover:shadow-md transition-shadow flex flex-col">
              <div className="bg-[#FFB020] p-6 text-white flex flex-col justify-between h-44 cursor-pointer" onClick={() => copyToClipboard("#FFB020")}>
                <div className="flex items-center justify-between">
                  <span className="font-display font-black text-xl tracking-tight">Tertiary</span>
                  <span className="font-mono text-xs font-bold opacity-90">#FFB020</span>
                </div>
                <div className="text-[11px] opacity-90 font-sans font-medium">Amber Urgency · "Selling Fast" & Stars</div>
              </div>
              <div className="h-14 flex w-full">
                {["#2E1B00", "#5C3600", "#8A5200", "#B86B0A", "#FFB020", "#FFC966", "#FFE6B3", "#FFF9ED"].map((hex) => (
                  <div key={hex} style={{ backgroundColor: hex }} onClick={() => copyToClipboard(hex)} className="flex-1 cursor-pointer hover:opacity-80 transition-opacity" title={hex} />
                ))}
              </div>
            </div>

            {/* Neutral */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-black/5 hover:shadow-md transition-shadow flex flex-col">
              <div className="bg-[#1B1B23] p-6 text-white flex flex-col justify-between h-44 cursor-pointer" onClick={() => copyToClipboard("#1B1B23")}>
                <div className="flex items-center justify-between">
                  <span className="font-display font-black text-xl tracking-tight">Neutral</span>
                  <span className="font-mono text-xs font-bold opacity-90">#1B1B23</span>
                </div>
                <div className="text-[11px] opacity-70 font-sans font-medium">Slate Black · 394x in Headings & Modals</div>
              </div>
              <div className="h-14 flex w-full">
                {["#0B0B0E", "#1B1B23", "#3A3A4A", "#64748B", "#94A3B8", "#CBD5E1", "#F1F5F9", "#FFFFFF"].map((hex) => (
                  <div key={hex} style={{ backgroundColor: hex }} onClick={() => copyToClipboard(hex)} className="flex-1 cursor-pointer hover:opacity-80 transition-opacity" title={hex} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 02. TYPOGRAPHY SYSTEM (CLEAN WHITE CARDS) */}
        <section id="typography" className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF4E7A]">02 / Typography</span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1B1B23]">Tri-Font Architecture</h2>
            </div>
            <span className="text-xs font-mono text-[#756C84]">Cabinet Grotesk • Manrope • Inter</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="bg-white rounded-[24px] border border-black/5 p-7 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#FF4E7A]">Display Specimen</span>
                <span className="text-xs font-bold text-[#756C84]">Cabinet Grotesk</span>
              </div>
              <div className="font-display font-black text-4xl text-[#1B1B23] tracking-tight leading-none">
                Aa Bb Cc 123
              </div>
              <p className="text-xs text-[#4B4B5A] leading-relaxed">
                Geometric, punchy headline font with negative tracking (<code className="bg-black/5 px-1 rounded">-0.02em</code>). Used for event titles, carousel headers, and hero headlines.
              </p>
              <div className="p-3 bg-[#F5F0EB] rounded-xl font-display font-bold text-base text-[#1B1B23]">
                Coldplay Live In Mumbai
              </div>
            </div>

            <div className="bg-white rounded-[24px] border border-black/5 p-7 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#00C896]">Body Specimen</span>
                <span className="text-xs font-bold text-[#756C84]">Manrope</span>
              </div>
              <div className="font-sans font-extrabold text-4xl text-[#1B1B23] tracking-tight leading-none">
                Aa Bb Cc 123
              </div>
              <p className="text-xs text-[#4B4B5A] leading-relaxed">
                Humanist interface typography engineered for effortless legibility. Used for buyer inputs, event descriptions, attendee cards, and venue lines.
              </p>
              <div className="p-3 bg-[#F5F0EB] rounded-xl font-sans text-xs text-[#4B4B5A]">
                Jio World Garden, BKC • Doors open at 7:00 PM
              </div>
            </div>

            <div className="bg-white rounded-[24px] border border-black/5 p-7 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#0284C7]">Numerals & Label</span>
                <span className="text-xs font-bold text-[#756C84]">Inter</span>
              </div>
              <div className="font-label font-black text-4xl text-[#1B1B23] tracking-tight leading-none">
                ₹1,499.00
              </div>
              <p className="text-xs text-[#4B4B5A] leading-relaxed">
                Tabular numerical precision. Used for ticket prices, timestamps, countdown clocks, badge tags, and CTA micro-copy.
              </p>
              <div className="p-3 bg-[#F5F0EB] rounded-xl font-label font-bold text-xs text-[#1B1B23] flex justify-between">
                <span>2 PASSES REMAINING</span>
                <span className="text-[#FF4E7A]">₹2,999</span>
              </div>
            </div>
          </div>
        </section>

        {/* 03. FULL-APP MOTION ARCHITECTURE & COMPONENT ANIMATIONS */}
        <section id="animations" className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF4E7A]">03 / Motion Book</span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1B1B23]">Full-App Animation & In-App Drawer Specs</h2>
            </div>
            <span className="text-xs font-mono text-[#756C84]">framer-motion v11 · Spring Dynamics</span>
          </div>

          {/* Live Interactive Motion Playground */}
          <div className="bg-gradient-to-br from-white via-[#FFF5F7] to-white rounded-[28px] border-2 border-[#FF4E7A]/20 p-6 sm:p-7 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/5 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF4E7A] animate-ping" />
                  <h3 className="font-display font-black text-lg text-[#1B1B23]">Interactive Animation Playground</h3>
                </div>
                <p className="text-xs text-[#756C84] mt-0.5">Test real physics micro-interactions and transitions directly in your browser.</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#FF4E7A]/10 text-xs font-mono font-bold text-[#FF4E7A] self-start sm:self-auto">Live Sandbox</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
              {/* 1. Live Carousel Pagination Dots */}
              <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-xs space-y-3">
                <div className="text-[11px] font-mono font-bold text-[#FF4E7A] uppercase tracking-wider">01 / Carousel Morph Dots</div>
                <p className="text-xs text-[#756C84]">Click dots to trigger liquid morphing indicator (6px → 22px):</p>
                <div className="flex items-center justify-center gap-2 py-3 bg-[#F5F0EB] rounded-xl">
                  {[0, 1, 2, 3].map((idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => setDemoDot(idx)}
                      animate={{
                        width: demoDot === idx ? 24 : 8,
                        backgroundColor: demoDot === idx ? "#FF4E7A" : "rgba(27, 27, 35, 0.25)",
                      }}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.85 }}
                      transition={{ type: "spring", stiffness: 480, damping: 30 }}
                      className="h-2 rounded-full cursor-pointer focus:outline-none"
                    />
                  ))}
                </div>
                <div className="font-mono text-[10px] text-neutral-500 text-center">stiffness: 480 · damping: 30</div>
              </div>

              {/* 2. Live Searchbar Placeholder Ticker */}
              <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-xs space-y-3">
                <div className="text-[11px] font-mono font-bold text-[#00C896] uppercase tracking-wider">02 / Searchbar Live Ticker</div>
                <p className="text-xs text-[#756C84]">Auto-rotating search prompt with smooth vertical slide:</p>
                <div className="h-10 px-3 bg-[#F5F0EB] rounded-full border border-black/5 flex items-center gap-2 overflow-hidden shadow-inner">
                  <Search className="w-4 h-4 text-neutral-400 flex-shrink-0" />
                  <div className="relative h-5 overflow-hidden flex-1 select-none">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={tickerIndex}
                        initial={{ opacity: 0, y: 7 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -7 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="text-xs text-neutral-600 truncate font-normal"
                      >
                        {DEMO_PROMPTS[tickerIndex]}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
                <div className="font-mono text-[10px] text-neutral-500 text-center">cycle: 3200ms · duration: 300ms</div>
              </div>

              {/* 3. Live Event Card Heart Pop */}
              <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-xs space-y-3">
                <div className="text-[11px] font-mono font-bold text-[#FF4E7A] uppercase tracking-wider">03 / Wishlist Heart Pop</div>
                <p className="text-xs text-[#756C84]">Click the bookmark heart to see tactile spring bounce:</p>
                <div className="flex items-center justify-center py-2 bg-[#F5F0EB] rounded-xl">
                  <motion.button
                    onClick={() => setDemoHeart(!demoHeart)}
                    whileHover={{ scale: 1.18 }}
                    whileTap={{ scale: 0.78 }}
                    transition={{ type: "spring", stiffness: 450, damping: 20 }}
                    className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <Heart
                      className={`w-5 h-5 transition-colors ${demoHeart ? "text-[#FF4E7A] fill-[#FF4E7A]" : "text-neutral-400"
                        }`}
                    />
                  </motion.button>
                </div>
                <div className="font-mono text-[10px] text-neutral-500 text-center">scale: 1.18 → 0.78 · spring</div>
              </div>

              {/* 4. Live Sidebar Slide Drawer */}
              <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-xs space-y-3">
                <div className="text-[11px] font-mono font-bold text-[#FFB020] uppercase tracking-wider">04 / Smooth Drawer Preview</div>
                <p className="text-xs text-[#756C84]">Trigger the liquid spring right-hand drawer:</p>
                <div className="flex items-center justify-center py-2 bg-[#F5F0EB] rounded-xl">
                  <motion.button
                    onClick={() => setDemoDrawerOpen(true)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    className="px-4 py-2 bg-[#1B1B23] text-white rounded-xl text-xs font-bold hover:bg-[#FF4E7A] transition-colors cursor-pointer shadow-xs"
                  >
                    Open Drawer Demo
                  </motion.button>
                </div>
                <div className="font-mono text-[10px] text-neutral-500 text-center">stiffness: 350 · damping: 32</div>
              </div>
            </div>
          </div>

          {/* Bento Grid Breakdown by Screen and Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* 1. Hero Section & Carousel */}
            <div className="bg-white rounded-[24px] border border-black/5 p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF4E7A]" />
                  <h3 className="font-display font-black text-base text-[#1B1B23]">1. Hero Section & Atmospheric Crossfade</h3>
                </div>
                <p className="text-xs text-[#756C84] leading-relaxed">
                  <strong>Where Used:</strong> Homepage Hero (<code className="bg-black/5 px-1 rounded">HeroCarousel.jsx</code>, <code className="bg-black/5 px-1 rounded">HeroBg</code>).
                </p>
                <ul className="text-xs text-[#756C84] space-y-1.5 list-disc pl-4">
                  <li><strong>Atmospheric Blurred Backdrop:</strong> Soft blurred poster image extends seamlessly into navigation and background with crossfade opacity transition on slide change.</li>
                  <li><strong>Auto-Advance Interval:</strong> Smooth 6000ms timer with pause-on-hover capability.</li>
                  <li><strong>Hero Badges:</strong> "Selling Fast" flame badge with <code className="text-[#FF4E7A] font-bold">animate-pulse</code> and On-Chain badge with soft backdrop blur.</li>
                  <li><strong>CTA Spring:</strong> <code className="bg-black/5 px-1 rounded">whileHover: scale: 1.04, x: 2</code>, <code className="bg-black/5 px-1 rounded">whileTap: scale: 0.94</code>.</li>
                </ul>
              </div>
              <div className="bg-black/5 p-3 rounded-xl font-mono text-[11px] text-[#1B1B23] space-y-1">
                <div className="text-[#FF4E7A] font-bold">// Hero CTA Spring Specs</div>
                <div>whileHover: {`{ scale: 1.04, x: 2 }`}</div>
                <div>whileTap: {`{ scale: 0.94 }`}</div>
                <div>transition: {`{ type: "spring", stiffness: 450, damping: 25 }`}</div>
              </div>
            </div>

            {/* 2. Carousel Horizontal Scroll & Morphing Pagination */}
            <div className="bg-white rounded-[24px] border border-black/5 p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00C896]" />
                  <h3 className="font-display font-black text-base text-[#1B1B23]">2. Carousel Rows & Morphing Dots</h3>
                </div>
                <p className="text-xs text-[#756C84] leading-relaxed">
                  <strong>Where Used:</strong> All home carousel rows, artist event rails, similar events (<code className="bg-black/5 px-1 rounded">Carousel.jsx</code>).
                </p>
                <ul className="text-xs text-[#756C84] space-y-1.5 list-disc pl-4">
                  <li><strong>Momentum Track:</strong> <code className="bg-black/5 px-1 rounded">scrollBy(dir * clientWidth)</code> with <code className="text-[#00C896] font-bold">snap-x snap-mandatory</code>.</li>
                  <li><strong>Card Hover Lift:</strong> <code className="bg-black/5 px-1 rounded">whileHover: y: -4</code>, spring physics <code className="text-[#00C896] font-bold">stiffness: 380, damping: 26</code>.</li>
                  <li><strong>Morphing Pagination Indicator:</strong> Active dot stretches from <code className="bg-black/5 px-1 rounded">6px → 22px</code> in pill shape with color transition <code className="text-[#FF4E7A] font-bold">#FF4E7A</code> vs inactive <code className="bg-black/5 px-1 rounded">rgba(27,27,35,0.22)</code>.</li>
                  <li><strong>Arrow Navigation Buttons:</strong> <code className="bg-black/5 px-1 rounded">whileHover: scale: 1.1</code>, <code className="bg-black/5 px-1 rounded">whileTap: scale: 0.9</code>.</li>
                </ul>
              </div>
              <div className="bg-black/5 p-3 rounded-xl font-mono text-[11px] text-[#1B1B23] space-y-1">
                <div className="text-[#00C896] font-bold">// Morphing Dot Animation</div>
                <div>animate: {`{ width: active ? 22 : 6, backgroundColor: active ? "#FF4E7A" : "rgba(27,27,35,0.22)" }`}</div>
                <div>transition: {`{ type: "spring", stiffness: 480, damping: 30 }`}</div>
              </div>
            </div>

            {/* 3. Searchbar Across All Screens */}
            <div className="bg-white rounded-[24px] border border-black/5 p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                  <h3 className="font-display font-black text-base text-[#1B1B23]">3. Searchbar Across All Screens</h3>
                </div>
                <p className="text-xs text-[#756C84] leading-relaxed">
                  <strong>Where Used:</strong> Navbar Omnibar (<code className="bg-black/5 px-1 rounded">Navbar.jsx</code>) & Search Dialog (<code className="bg-black/5 px-1 rounded">SearchModal.jsx</code>).
                </p>
                <ul className="text-xs text-[#756C84] space-y-1.5 list-disc pl-4">
                  <li><strong>Header Shrink On Scroll:</strong> Navbar transitions from tall transparent hero state to compact frosted glass (<code class="text-[#3B82F6] font-bold">duration-300 ease-out</code>). Omnibar height reduces from 48px to 38px.</li>
                  <li><strong>Animated Placeholder Ticker:</strong> Prompt text slides up and out every 3.2s with <code className="bg-black/5 px-1 rounded">initial: y: 7</code>, <code className="bg-black/5 px-1 rounded">exit: y: -7</code>.</li>
                  <li><strong>Search Dialog Entrance:</strong> Desktop popup scales from center (<code className="bg-black/5 px-1 rounded">scale: 0.95 → 1, y: 20 → 0</code>, <code className="text-[#3B82F6] font-bold">stiffness: 420, damping: 32, mass: 0.7</code>) over frosted backdrop.</li>
                  <li><strong>Mobile Sheet:</strong> Full-bleed viewport sheet with top searchbar fixed in place.</li>
                </ul>
              </div>
              <div className="bg-black/5 p-3 rounded-xl font-mono text-[11px] text-[#1B1B23] space-y-1">
                <div className="text-[#3B82F6] font-bold">// Search Modal Spring Dynamics</div>
                <div>initial: {`{ opacity: 0, scale: 0.95, y: 20 }`}</div>
                <div>animate: {`{ opacity: 1, scale: 1, y: 0 }`}</div>
                <div>transition: {`{ type: "spring", stiffness: 420, damping: 32, mass: 0.7 }`}</div>
              </div>
            </div>

            {/* 4. Category Section & Glow Bloomer */}
            <div className="bg-white rounded-[24px] border border-black/5 p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]" />
                  <h3 className="font-display font-black text-base text-[#1B1B23]">4. Category Section & Visual Glow</h3>
                </div>
                <p className="text-xs text-[#756C84] leading-relaxed">
                  <strong>Where Used:</strong> Homepage Category Carousel & Search Modal Browse Matrix.
                </p>
                <ul className="text-xs text-[#756C84] space-y-1.5 list-disc pl-4">
                  <li><strong>Soft Gradient Bloom:</strong> On card hover, a subtle radial gradient washes across the background tailored to category branding (Music pink, Business blue, Education green, Food amber).</li>
                  <li><strong>Outer Shadow Glow:</strong> Hover triggers an ambient colored shadow (<code className="text-[#8B5CF6] font-bold">shadow-[0_8px_20px_rgba(...)]</code>).</li>
                  <li><strong>3D Asset Micro-Lift:</strong> The high-resolution 3D category icon elevates slightly (<code className="bg-black/5 px-1 rounded">translate-y-[-3px]</code>) on hover.</li>
                  <li><strong>Active State Ring:</strong> Selected category is bordered with an animated double ring (<code className="bg-black/5 px-1 rounded">ring-2 ring-primary/30</code>).</li>
                </ul>
              </div>
              <div className="bg-black/5 p-3 rounded-xl font-mono text-[11px] text-[#1B1B23] space-y-1">
                <div className="text-[#8B5CF6] font-bold">// Category Hover Shadow Bloom</div>
                <div>hoverBg: "hover:bg-gradient-to-r hover:from-[#FFE4EC] hover:to-white"</div>
                <div>glow: "group-hover:shadow-[0_8px_20px_rgba(255,78,122,0.22)]"</div>
              </div>
            </div>

            {/* 5. Event Cards & Media Matrix */}
            <div className="bg-white rounded-[24px] border border-black/5 p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF4E7A]" />
                  <h3 className="font-display font-black text-base text-[#1B1B23]">5. Event Cards & Grid Media</h3>
                </div>
                <p className="text-xs text-[#756C84] leading-relaxed">
                  <strong>Where Used:</strong> Event Cards across Home, Search, Browse, and Organizer pages (<code className="bg-black/5 px-1 rounded">EventCard.jsx</code>).
                </p>
                <ul className="text-xs text-[#756C84] space-y-1.5 list-disc pl-4">
                  <li><strong>Card Hover Lift:</strong> <code className="bg-black/5 px-1 rounded">hover:-translate-y-1</code> with <code className="text-[#FF4E7A] font-bold">duration-300 ease-out</code> and shadow expansion.</li>
                  <li><strong>Slow Zoom Media Reveal:</strong> Event photography scales smoothly (<code className="text-[#FF4E7A] font-bold">group-hover:scale-106 duration-700 ease-out</code>).</li>
                  <li><strong>Wishlist Heart Pop:</strong> Tactile micro-bounce on click: <code className="bg-black/5 px-1 rounded">whileHover: scale: 1.15</code>, <code className="bg-black/5 px-1 rounded">whileTap: scale: 0.8</code> with spring rebound.</li>
                  <li><strong>Status Badges:</strong> Urgency pulse on "Selling Fast" badge and on-chain verification glow.</li>
                </ul>
              </div>
              <div className="bg-black/5 p-3 rounded-xl font-mono text-[11px] text-[#1B1B23] space-y-1">
                <div className="text-[#FF4E7A] font-bold">// Card & Heart Animation Specs</div>
                <div>cardHover: "hover:-translate-y-1 transition-all duration-300 ease-out"</div>
                <div>imgZoom: "group-hover:scale-106 transition-transform duration-700 ease-out"</div>
                <div>heartSpring: {`{ type: "spring", stiffness: 450, damping: 20 }`}</div>
              </div>
            </div>

            {/* 6. Smooth Sidebars & Drawers (Profile & Organizer) */}
            <div className="bg-white rounded-[24px] border border-black/5 p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00C896]" />
                  <h3 className="font-display font-black text-base text-[#1B1B23]">6. Smooth Sidebars & Drawers</h3>
                </div>
                <p className="text-xs text-[#756C84] leading-relaxed">
                  <strong>Where Used:</strong> User Profile Menu (<code className="bg-black/5 px-1 rounded">ProfileSidebarMenu.jsx</code>) & Organizer Nav (<code className="bg-black/5 px-1 rounded">OrganizerSidebar.jsx</code>).
                </p>
                <ul className="text-xs text-[#756C84] space-y-1.5 list-disc pl-4">
                  <li><strong>Right Profile Drawer Slide:</strong> Slides in from right edge (<code className="bg-black/5 px-1 rounded">x: 100% → 0</code>) using liquid spring physics (<code className="text-[#00C896] font-bold">stiffness: 350, damping: 32, mass: 0.8</code>).</li>
                  <li><strong>Left Organizer Drawer Slide:</strong> Mobile organizer sidebar enters from left (<code className="bg-black/5 px-1 rounded">x: -100% → 0</code>).</li>
                  <li><strong>Backdrop Fade:</strong> Dark blur overlay fades seamlessly (<code className="bg-black/5 px-1 rounded">opacity: 0 → 1</code> in <code className="text-[#00C896] font-bold">0.28s easeOut</code>).</li>
                  <li><strong>Hardware Acceleration:</strong> Rendered with <code className="bg-black/5 px-1 rounded">will-change-transform</code> and locked body scrolling.</li>
                </ul>
              </div>
              <div className="bg-black/5 p-3 rounded-xl font-mono text-[11px] text-[#1B1B23] space-y-1">
                <div className="text-[#00C896] font-bold">// Profile Sidebar Drawer Motion</div>
                <div>initial: {`{ x: "100%", opacity: 0.6 }`}</div>
                <div>animate: {`{ x: 0, opacity: 1 }`}</div>
                <div>exit: {`{ x: "100%", opacity: 0.6 }`}</div>
                <div>transition: {`{ type: "spring", stiffness: 350, damping: 32, mass: 0.8 }`}</div>
              </div>
            </div>

            {/* 7. Bottom Navigation Capsule (Mobile) */}
            <div className="bg-white rounded-[24px] border border-black/5 p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF4E7A]" />
                  <h3 className="font-display font-black text-base text-[#1B1B23]">7. Bottom Navigation Capsule</h3>
                </div>
                <p className="text-xs text-[#756C84] leading-relaxed">
                  <strong>Where Used:</strong> Mobile Floating Navigation (<code className="bg-black/5 px-1 rounded">BottomNav.jsx</code>).
                </p>
                <ul className="text-xs text-[#756C84] space-y-1.5 list-disc pl-4">
                  <li><strong>Capsule Entry:</strong> Mounts with spring entrance from below (<code className="bg-black/5 px-1 rounded">initial: y: 70, opacity: 0</code>, <code className="text-[#FF4E7A] font-bold">stiffness: 320, damping: 26</code>).</li>
                  <li><strong>Active Tab Bloom:</strong> Selected item displays vivid gradient fill (<code className="bg-black/5 px-1 rounded">from-[#FF4E7A] to-[#E11D48]</code>) and glowing drop shadow.</li>
                  <li><strong>Tap Feedback:</strong> Tactile micro-depression on click (<code className="text-[#FF4E7A] font-bold">active:scale-95</code>).</li>
                  <li><strong>Dynamic Role Transformation:</strong> Automatically morphs secondary pill into "Create Event" for event organizers.</li>
                </ul>
              </div>
              <div className="bg-black/5 p-3 rounded-xl font-mono text-[11px] text-[#1B1B23] space-y-1">
                <div className="text-[#FF4E7A] font-bold">// Bottom Nav Capsule Transition</div>
                <div>initial: {`{ y: 70, opacity: 0 }`}</div>
                <div>animate: {`{ y: 0, opacity: 1 }`}</div>
                <div>transition: {`{ type: "spring", stiffness: 320, damping: 26 }`}</div>
              </div>
            </div>

            {/* 8. Modals, Sheets & Feedback Toasts */}
            <div className="bg-white rounded-[24px] border border-black/5 p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1B1B23]" />
                  <h3 className="font-display font-black text-base text-[#1B1B23]">8. Dialogs, Modals & Toast Feedback</h3>
                </div>
                <p className="text-xs text-[#756C84] leading-relaxed">
                  <strong>Where Used:</strong> AuthModal, EditProfileModal, Checkout sheets, Sonner notifications.
                </p>
                <ul className="text-xs text-[#756C84] space-y-1.5 list-disc pl-4">
                  <li><strong>Centered Modal Scale:</strong> <code className="bg-black/5 px-1 rounded">scale: 0.96 → 1.0</code>, <code className="bg-black/5 px-1 rounded">y: 12px → 0</code> with smooth backdrop blur.</li>
                  <li><strong>Action Feedback Toast:</strong> Slide down from top-center with auto-dismiss progress bar.</li>
                  <li><strong>3D Ticket Flip:</strong> Rotating JWT QR code reveals via 3D Y-axis flip (<code className="bg-black/5 px-1 rounded">rotateY: 0° → 180°</code> over 500ms).</li>
                  <li><strong>Blockchain Ripple:</strong> Concentric teal rings expanding <code className="bg-black/5 px-1 rounded">scale(0) → scale(2.4)</code> on ticket transfer.</li>
                </ul>
              </div>
              <div className="bg-black/5 p-3 rounded-xl font-mono text-[11px] text-[#1B1B23] space-y-1">
                <div className="text-[#1B1B23] font-bold">// Modal Fluid Pop</div>
                <div>initial: {`{ opacity: 0, scale: 0.96, y: 12 }`}</div>
                <div>animate: {`{ opacity: 1, scale: 1, y: 0 }`}</div>
                <div>transition: {`{ type: "spring", stiffness: 420, damping: 30 }`}</div>
              </div>
            </div>

            {/* 9. Interactive Motion Summary Card */}
            <div className="bg-[#1B1B23] rounded-[24px] p-6 flex flex-col justify-between space-y-4 text-white shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00C896]" />
                  <h3 className="font-display font-black text-base text-white">9. Motion Physics Reference Standard</h3>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  Passqo motion design adheres to real-world physical inertia: elements never move linearly. Springs provide tactile satisfaction without feeling sluggish.
                </p>
              </div>
              <div className="space-y-2 text-xs font-mono pt-1">
                <div className="flex justify-between border-b border-white/10 pb-1.5">
                  <span className="text-neutral-400">Tactile Micro-Spring:</span>
                  <span className="text-[#FF4E7A]">stiffness: 450, damping: 25</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1.5">
                  <span className="text-neutral-400">Modal / Dialog Spring:</span>
                  <span className="text-[#3B82F6]">stiffness: 420, damping: 32</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1.5">
                  <span className="text-neutral-400">Drawer Slide Spring:</span>
                  <span className="text-[#00C896]">stiffness: 350, damping: 32</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Pagination Stretch:</span>
                  <span className="text-[#FFB020]">stiffness: 480, damping: 30</span>
                </div>
              </div>
            </div>

          </div>

          {/* Live Drawer Modal Simulation in React */}
          <AnimatePresence>
            {demoDrawerOpen && (
              <div className="fixed inset-0 z-[99999] flex justify-end">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="fixed inset-0 bg-black/50 backdrop-blur-xs cursor-pointer"
                  onClick={() => setDemoDrawerOpen(false)}
                />
                <motion.aside
                  initial={{ x: "100%", opacity: 0.6 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: "100%", opacity: 0.6 }}
                  transition={{ type: "spring", stiffness: 350, damping: 32, mass: 0.8 }}
                  className="fixed inset-0 sm:left-auto sm:right-0 sm:top-0 sm:bottom-0 w-full sm:w-auto sm:max-w-[420px] h-full min-h-screen z-[99999] bg-[#F5F0EB] shadow-2xl p-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-black/10 pb-3">
                      <span className="font-display font-black text-lg text-[#1B1B23]">Sidebar Drawer Demo</span>
                      <button
                        onClick={() => setDemoDrawerOpen(false)}
                        className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-sm font-bold cursor-pointer"
                      >
                        <X className="w-4 h-4 text-neutral-600" />
                      </button>
                    </div>
                    <p className="text-xs text-[#756C84] leading-relaxed">
                      This demonstrates the smooth slide-in spring physics used in the <strong>ProfileSidebarMenu</strong> and <strong>OrganizerSidebar</strong>.
                    </p>
                    <div className="p-3 bg-white rounded-xl border border-black/5 font-mono text-[11px] text-[#4B4B5A] space-y-1">
                      <div className="text-[#00C896] font-bold">// Liquid Drawer Spring</div>
                      <div>transition: spring</div>
                      <div>stiffness: 350 | damping: 32</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setDemoDrawerOpen(false)}
                    className="w-full py-2.5 bg-[#FF4E7A] text-white rounded-xl text-xs font-bold hover:bg-[#E03A64] transition-colors cursor-pointer"
                  >
                    Close Drawer
                  </button>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>
        </section>

        {/* 04. BOTTOM NAVIGATION SIMULATOR */}
        <section id="simulator" className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF4E7A]">04 / Layout Simulator</span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1B1B23]">Bottom Navigation Simulator</h2>
            </div>
            <span className="text-xs font-mono text-[#756C84]">Breakpoint Cutoff & Role Adaptation</span>
          </div>

          <div className="bg-white rounded-[24px] border border-black/5 p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[#F5F0EB] rounded-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-label font-bold text-[#1B1B23]">Screen Width:</span>
                <input
                  type="range"
                  min="320"
                  max="440"
                  value={simWidth}
                  onChange={(e) => setSimWidth(Number(e.target.value))}
                  className="accent-[#FF4E7A] cursor-pointer w-32 sm:w-48"
                />
                <span className="font-mono font-bold text-xs text-[#FF4E7A]">{simWidth}px</span>
              </div>

              <button
                onClick={() => setIsOrganizerSim(!isOrganizerSim)}
                className={`px-4 py-2 rounded-full text-xs font-label font-bold transition-all shadow-xs ${isOrganizerSim
                  ? "bg-[#0284C7] text-white shadow-sm ring-2 ring-[#0284C7]/50"
                  : "bg-white text-[#4B4B5A] hover:bg-black/5"
                  }`}
              >
                {isOrganizerSim ? "Switch Role: Organiser" : "Switch Role: Attendee"}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F0EB] text-xs text-[#4B4B5A] flex items-center justify-between">
              <span>
                {isOrganizerSim ? (
                  <>
                    <strong className="text-[#0284C7]">Organiser Mode:</strong> Pill 2 automatically transforms into <code className="bg-black/5 px-1 rounded font-bold">Create Event</code> (&lt; 370px cutoff).
                  </>
                ) : (
                  <>
                    <strong>Attendee Mode:</strong> Pill 2 displays <code className="bg-black/5 px-1 rounded font-bold">Become an organizer</code> (&lt; 400px cutoff).
                  </>
                )}
              </span>
              <span className="text-[11px] font-mono text-[#756C84]">Rule: &lt; 400px hides Pill 2 (Attendee) · &lt; 370px (Organiser)</span>
            </div>

            {/* Viewport Frame (Exact App Navigation Mirror) */}
            <div className="flex justify-center p-6 sm:p-10 bg-[#EDE8E2] rounded-3xl border border-black/10">
              <div
                style={{ width: `${simWidth}px` }}
                className="h-72 bg-[#F5F0EB] rounded-3xl border-4 border-[#1B1B23] p-4 pb-0 flex flex-col justify-between shadow-2xl transition-all duration-200 relative overflow-hidden"
              >
                {/* Mobile Screen Header Status */}
                <div className="flex items-center justify-between text-[10px] text-[#756C84] font-mono border-b border-black/5 pb-2 z-10">
                  <span>Width: {simWidth}px ({simWidth < (isOrganizerSim ? 370 : 400) ? `< ${isOrganizerSim ? 370 : 400}px: Only Pill 1 Visible` : `≥ ${isOrganizerSim ? 370 : 400}px: Both Pills Visible`})</span>
                  <span className={`px-2 py-0.5 rounded-full font-bold ${isOrganizerSim ? "bg-[#FF4E7A]/15 text-[#FF4E7A]" : "bg-black/5 text-[#1B1B23]"}`}>
                    {isOrganizerSim ? "Organiser" : "Attendee"}
                  </span>
                </div>

                {/* Authentic App Feed Context (Happening near you + Event Card) */}
                <div className="flex-1 py-1.5 flex flex-col justify-between select-none pointer-events-none relative z-0">
                  <div className="flex items-center justify-between px-1">
                    <span className="font-display font-bold text-lg sm:text-xl text-[#FF4E7A] tracking-tight">Happening near you</span>
                    <span className="text-xs font-bold text-[#FF4E7A]">See all</span>
                  </div>
                  {/* Card Preview with Selling Fast Badge and Wishlist Heart (Exact Yellow & Red Event Banner) */}
                  <div className="relative h-28 rounded-2xl overflow-hidden bg-gradient-to-r from-[#FFB020] via-[#FF4E7A] to-[#E11D48] shadow-sm flex items-end p-2.5">
                    <div className="absolute inset-0 bg-black/25" />
                    <div className="relative z-10 flex items-center justify-between w-full">
                      <span className="inline-flex items-center gap-1.5 bg-black/40 backdrop-blur-md text-white text-[9.5px] font-bold px-2.5 py-1 rounded-full border border-white/30 shadow-xs font-sans">
                        <Flame className="w-3 h-3 text-[#FF4E7A] fill-[#FF4E7A] animate-pulse" />
                        <span>Selling Fast</span>
                      </span>
                      <div className="w-6 h-6 rounded-full bg-black/35 backdrop-blur-md border border-white/30 flex items-center justify-center text-white text-xs">
                        ♡
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Simulated Dual-Pill Capsule Bar (Pixel-Perfect App Navigation) */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 px-1 pt-1 pb-2 z-20">

                  {/* Pill 1: Navigation Glass Capsule (Exact White Capsule) */}
                  <nav aria-label="Bottom Navigation" className="flex-1 max-w-[250px] xs:max-w-[270px] sm:max-w-[290px] h-[54px] p-1.5 bg-white/95 backdrop-blur-2xl rounded-full border border-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(255,255,255,0.8)] flex items-center justify-between">
                    {/* Home Tab */}
                    <div
                      onClick={() => setSimTab("home")}
                      className={`h-full px-4 sm:px-4.5 rounded-full flex flex-col items-center justify-center gap-0.5 cursor-pointer select-none transition-all ${simTab === "home"
                        ? "bg-gradient-to-r from-[#FF4E7A] to-[#E11D48] text-white shadow-[0_2px_10px_rgba(225,29,72,0.35)]"
                        : "flex-1 text-[#4A4A58] hover:text-[#1B1B23]"
                        }`}
                    >
                      <Home className="w-4 h-4 flex-shrink-0" fill={simTab === "home" ? "currentColor" : "none"} />
                      <span className="text-[9.5px] sm:text-[10px] font-bold leading-none tracking-tight">Home</span>
                    </div>

                    {/* Search Tab */}
                    <div
                      onClick={() => setSimTab("search")}
                      className={`h-full px-4 sm:px-4.5 rounded-full flex flex-col items-center justify-center gap-0.5 cursor-pointer select-none transition-all ${simTab === "search"
                        ? "bg-gradient-to-r from-[#FF4E7A] to-[#E11D48] text-white shadow-[0_2px_10px_rgba(225,29,72,0.35)]"
                        : "flex-1 text-[#4A4A58] hover:text-[#1B1B23]"
                        }`}
                    >
                      <Search className="w-4 h-4 flex-shrink-0 stroke-[2.2]" />
                      <span className="text-[9.5px] sm:text-[10px] font-semibold leading-none tracking-tight">Search</span>
                    </div>

                    {/* Passes Tab */}
                    <div
                      onClick={() => setSimTab("passes")}
                      className={`h-full px-4 sm:px-4.5 rounded-full flex flex-col items-center justify-center gap-0.5 cursor-pointer select-none transition-all ${simTab === "passes"
                        ? "bg-gradient-to-r from-[#FF4E7A] to-[#E11D48] text-white shadow-[0_2px_10px_rgba(225,29,72,0.35)]"
                        : "flex-1 text-[#4A4A58] hover:text-[#1B1B23]"
                        }`}
                    >
                      <Ticket className="w-4 h-4 flex-shrink-0" fill={simTab === "passes" ? "currentColor" : "none"} />
                      <span className="text-[9.5px] sm:text-[10px] font-semibold leading-none tracking-tight">Passes</span>
                    </div>
                  </nav>

                  {/* Pill 2: Action Button Capsule (Exact Electric Pink Capsule - < 400px hides Attendee, < 370px hides Organiser) */}
                  {simWidth >= (isOrganizerSim ? 370 : 400) && (
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex-shrink-0">
                      <button className="h-[52px] sm:h-[54px] px-3.5 sm:px-4.5 rounded-full bg-gradient-to-r from-[#FF4E7A] to-[#E11D48] text-white font-bold text-[11.5px] sm:text-xs tracking-tight flex items-center justify-center gap-1.5 shadow-[0_6px_20px_rgba(255,78,122,0.35),inset_0_1px_2px_rgba(255,255,255,0.4)] border border-white/25 whitespace-nowrap active:scale-95 transition-all cursor-pointer select-none">
                        <Plus className="w-3.5 h-3.5 stroke-[2.8]" />
                        <span>{isOrganizerSim ? "Create Event" : "Become an organizer"}</span>
                      </button>
                    </motion.div>
                  )}

                </div>

                {/* Phone Gesture Indicator Bar (Matches Screen Bottom) */}
                <div className="w-full bg-[#1B1B23] h-4.5 flex items-center justify-center flex-shrink-0 -mx-4 mt-0.5">
                  <div className="w-24 h-1 bg-white/80 rounded-full" />
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* 05. CATEGORIES 3D ICONS */}
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF4E7A]">05 / Event Categories</span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1B1B23]">Category 3D Icons</h2>
            </div>
            <span className="text-xs font-mono text-[#756C84]">9 Official Assets</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => (
              <div key={cat.key} className="bg-white rounded-[20px] border border-black/5 p-4 flex items-center gap-4 shadow-xs">
                <div
                  className="w-14 h-14 rounded-2xl p-2 border border-black/5 flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundImage: `linear-gradient(to bottom, ${cat.glow}, white)`,
                    boxShadow: `0 4px 14px ${cat.glow}`,
                  }}
                >
                  <img src={cat.icon} alt={cat.label} className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#1B1B23]">{cat.label}</div>
                  <div className="text-[11px] font-mono" style={{ color: cat.accent }}>{cat.icon.split("/").pop()}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Minimal Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-8 mt-20 pt-8 border-t border-black/10 text-xs text-[#756C84] flex items-center justify-between">
        <div>PassQo Design System 2.0</div>
        <Link to="/" className="text-[#FF4E7A] hover:underline">Back to Marketplace</Link>
      </footer>
    </div>
  );
}
