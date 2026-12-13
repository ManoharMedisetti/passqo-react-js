import { useState } from "react";
import { getUser } from "@/lib/auth/storage";
import {
  Image as ImageIcon,
  UploadCloud,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  Globe,
  Briefcase,
  CreditCard,
} from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

export function OrganizerProfilePage() {
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const [logoPreview, setLogoPreview] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [verifiedDocName, setVerifiedDocName] = useState("");
  const [stripeConnected, setStripeConnected] = useState(false);

  const [slug, setSlug] = useState("staging.passqo.co/organizers/man-events");
  const [businessName, setBusinessName] = useState("man events");
  const [aboutOrg, setAboutOrg] = useState("");
  const [website, setWebsite] = useState("");
  const [taxNote, setTaxNote] = useState("");
  const [socials, setSocials] = useState({
    instagram: "",
    twitter: "",
    facebook: "",
    linkedin: "",
    tiktok: "",
    youtube: "",
  });

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2500);
  };

  const handleImageUpload = (e, setter, label) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setter(reader.result);
        showToast(`${label} updated (${file.name})`);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="profile"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Organiser Profile"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-12 space-y-6">
        {/* Action Header */}
        <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
              Organiser Profile
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
              This info appears on your event pages and is visible to attendees.
            </p>
          </div>
          <button
            type="button"
            onClick={() => showToast("Profile saved successfully!")}
            className="h-10 px-5 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
          >
            Save Profile
          </button>
        </section>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Full-Width 12-Col Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* LEFT 7 COLS: BUSINESS DETAILS & SOCIALS */}
          <div className="xl:col-span-7 space-y-6">
            {/* Card 1: HOW ATTENDEES SEE YOU */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-3">
              <span className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-wider block">
                HOW ATTENDEES SEE YOU
              </span>
              <div className="flex items-center gap-3.5">
                {logoPreview ? (
                  <img
                    src={logoPreview}
                    alt="Organizer logo"
                    className="w-12 h-12 rounded-xl object-cover border border-[#e2e8f0]"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-[#0f172a] text-white font-display font-black text-lg flex items-center justify-center">
                    {(businessName || "M")[0].toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="font-display font-extrabold text-base text-[#0f172a]">
                      {businessName || "man events"}
                    </strong>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </span>
                  </div>
                  <p className="text-xs text-[#64748b] mt-0.5">
                    PassQO Creator • Visakhapatnam, India • 5 Events Listed
                  </p>
                </div>
              </div>
            </div>

            {/* Card 5: BUSINESS DETAILS */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-[#f1f5f9] pb-3">
                <Briefcase className="w-4 h-4 text-[#00C896]" />
                <h2 className="font-display font-extrabold text-base text-[#0f172a]">
                  Business Details
                </h2>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#64748b] mb-1.5">
                  Business / Organisation Name *
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#64748b] mb-1.5">
                  About Your Organisation
                </label>
                <textarea
                  rows={3}
                  value={aboutOrg}
                  onChange={(e) => setAboutOrg(e.target.value)}
                  placeholder="A short description attendees will see on your event pages..."
                  className="w-full p-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#64748b] mb-1.5">
                  Website
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://yoursite.com"
                    className="w-full h-10 pl-10 pr-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#64748b] mb-1.5">
                  Tax / Billing Note (Optional)
                </label>
                <textarea
                  rows={2}
                  value={taxNote}
                  onChange={(e) => setTaxNote(e.target.value)}
                  placeholder="e.g. VAT number, business registration number..."
                  className="w-full p-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-sm text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                />
                <p className="text-[11px] text-[#94a3b8] mt-1">
                  Printed on order receipts as-is. Passqo doesn't calculate or remit tax.
                </p>
              </div>

              {/* Social Links */}
              <div className="pt-2 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748b] block">
                  Social Links
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { key: "instagram", label: "Instagram", ph: "https://instagram.com/..." },
                    { key: "twitter", label: "X / Twitter", ph: "https://x.com/..." },
                    { key: "facebook", label: "Facebook", ph: "https://facebook.com/..." },
                    { key: "linkedin", label: "LinkedIn", ph: "https://linkedin.com/..." },
                    { key: "tiktok", label: "TikTok", ph: "https://tiktok.com/@..." },
                    { key: "youtube", label: "YouTube", ph: "https://youtube.com/@..." },
                  ].map((s) => (
                    <div key={s.key}>
                      <label className="block text-[10px] font-bold uppercase text-[#94a3b8] mb-1">
                        {s.label}
                      </label>
                      <input
                        type="url"
                        value={socials[s.key]}
                        onChange={(e) =>
                          setSocials((prev) => ({ ...prev, [s.key]: e.target.value }))
                        }
                        placeholder={s.ph}
                        className="w-full h-9 px-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white text-xs text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => showToast("Profile saved successfully!")}
                  className="h-10 px-6 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLS: BRANDING, VERIFICATION, VANITY URL, PAYMENTS */}
          <div className="xl:col-span-5 space-y-6">
            {/* Branding (Logo & Banner) */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#00C896]" />
                <h2 className="font-display font-extrabold text-base text-[#0f172a]">
                  Branding
                </h2>
              </div>
              <p className="text-xs text-[#64748b]">
                Your logo and banner appear on your public organiser page and event listings.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8]">
                    LOGO
                  </span>
                  <label className="h-36 rounded-xl border-2 border-dashed border-[#cbd5e1] hover:border-[#00C896] bg-[#f8fafc] flex flex-col items-center justify-center p-3 text-center cursor-pointer transition-colors overflow-hidden">
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Logo preview"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <>
                        <UploadCloud className="w-6 h-6 text-[#94a3b8]" />
                        <span className="font-bold text-xs text-[#0f172a] mt-2">
                          Add Logo
                        </span>
                        <span className="text-[10px] text-[#94a3b8]">
                          JPEG, PNG, WebP up to 5MB
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, setLogoPreview, "Logo")}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8]">
                    BANNER
                  </span>
                  <label className="h-36 rounded-xl border-2 border-dashed border-[#cbd5e1] hover:border-[#00C896] bg-[#f8fafc] flex flex-col items-center justify-center p-3 text-center cursor-pointer transition-colors overflow-hidden">
                    {bannerPreview ? (
                      <img
                        src={bannerPreview}
                        alt="Banner preview"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <>
                        <UploadCloud className="w-6 h-6 text-[#94a3b8]" />
                        <span className="font-bold text-xs text-[#0f172a] mt-2">
                          Add Banner
                        </span>
                        <span className="text-[10px] text-[#94a3b8]">
                          1920 × 480 recommended
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, setBannerPreview, "Banner")}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Get Verified */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00C896]" />
                <h2 className="font-display font-extrabold text-base text-[#0f172a]">
                  Get Verified
                </h2>
              </div>
              <p className="text-xs text-[#64748b]">
                Upload proof of your business or identity (registration document, ID, etc.) for review. Once approved, a verified badge appears next to your organiser name everywhere.
              </p>
              <label className="inline-flex h-9 px-4 rounded-xl bg-white border border-[#e2e8f0] hover:border-[#0f172a] text-xs font-bold text-[#0f172a] items-center gap-2 transition-colors cursor-pointer">
                <UploadCloud className="w-4 h-4 text-[#64748b]" />
                <span>
                  {verifiedDocName ? `Uploaded: ${verifiedDocName}` : "Upload Document"}
                </span>
                <input
                  type="file"
                  accept=".pdf,image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      setVerifiedDocName(f.name);
                      showToast(`Document "${f.name}" uploaded for review!`);
                    }
                  }}
                  className="hidden"
                />
              </label>
            </div>

            {/* Public Page Vanity URL */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-extrabold text-base text-[#0f172a]">
                  Public Page
                </h2>
                <a
                  href={`https://${slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#008A66] hover:underline inline-flex items-center gap-1"
                >
                  <span>View</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="flex-1 h-10 px-3.5 rounded-xl border border-[#e2e8f0] text-xs font-mono text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                />
                <button
                  type="button"
                  onClick={() => showToast("Public URL updated!")}
                  className="h-10 px-4 rounded-xl bg-[#0f172a] text-white text-xs font-bold hover:bg-black transition-colors cursor-pointer"
                >
                  Update
                </button>
              </div>
              <p className="text-[11px] text-[#94a3b8]">
                Lowercase letters, numbers, and hyphens only, 3–60 characters.
              </p>
            </div>

            {/* Payments (Connect Stripe) */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#00C896]" />
                <h2 className="font-display font-extrabold text-base text-[#0f172a]">
                  Payments
                </h2>
              </div>
              <p className="text-xs text-[#64748b]">
                By default, all your events are free. Connect Stripe to set paid ticket prices — payouts go straight to your own Stripe account, Passqo doesn't take a cut.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStripeConnected(true);
                  showToast("Stripe Connect linked successfully!");
                }}
                className={`h-10 px-5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  stripeConnected
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-[#0f172a] hover:bg-black text-white"
                }`}
              >
                {stripeConnected ? "✓ Stripe Connected" : "Connect Stripe"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrganizerProfilePage;
