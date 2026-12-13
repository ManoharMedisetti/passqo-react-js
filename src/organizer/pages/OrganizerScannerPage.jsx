import { useState } from "react";
import { getUser } from "@/lib/auth/storage";
import { Scan, Camera, CheckCircle2, Search } from "lucide-react";
import { OrganizerSidebar } from "../components/OrganizerSidebar";
import { OrganizerHeader } from "../components/OrganizerHeader";

export function OrganizerScannerPage() {
  const [user] = useState(
    () => getUser() || { name: "man events", email: "manohar@passqo.com" }
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [selectedGate, setSelectedGate] = useState("Gate 1 - Main Entrance");
  const [manualCode, setManualCode] = useState("");
  const [lastVerified, setLastVerified] = useState({
    attendee: "Alex Turner",
    tier: "VIP Fan Access",
    code: "#PQ-88941",
    gate: "Gate 1",
  });
  const [toastMsg, setToastMsg] = useState("");

  const [stream, setStream] = useState([
    {
      id: "scan-1",
      time: "Just now",
      attendee: "Alex Turner",
      tier: "VIP Access",
      code: "#PQ-88941",
      valid: true,
    },
    {
      id: "scan-2",
      time: "3 mins ago",
      attendee: "Sarah Jenkins",
      tier: "General Admission",
      code: "#PQ-77120",
      valid: true,
    },
    {
      id: "scan-3",
      time: "8 mins ago",
      attendee: "Rahul Kumar",
      tier: "General Admission",
      code: "#PQ-77121",
      valid: true,
    },
  ]);

  const playChime = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
      osc.frequency.setValueAtTime(880.0, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    } catch {}
  };

  const recordScan = (attendee, code, tier = "General Admission") => {
    playChime();
    const gateShort = selectedGate.split(" - ")[0];
    const newScan = {
      id: "scan-" + Date.now(),
      time: "Just now",
      attendee,
      tier,
      code,
      valid: true,
    };
    setLastVerified({ attendee, tier, code, gate: gateShort });
    setStream((prev) => [newScan, ...prev]);
    setToastMsg(`${attendee} Admitted! (${code})`);
    setTimeout(() => setToastMsg(""), 2500);
  };

  const handleSimulateScan = () => {
    const guestNames = [
      "Elena Rostova",
      "Liam O'Connor",
      "David Miller",
      "Priya Patel",
    ];
    const randomGuest =
      guestNames[Math.floor(Math.random() * guestNames.length)];
    const randomCode = `#PQ-${Math.floor(10000 + Math.random() * 90000)}`;
    recordScan(randomGuest, randomCode);
  };

  const handleManualVerify = (e) => {
    e.preventDefault();
    const cleaned = manualCode.trim();
    if (!cleaned) return;
    const formatted = cleaned.startsWith("#")
      ? cleaned.toUpperCase()
      : `#${cleaned.toUpperCase()}`;
    recordScan("Verified Guest", formatted, "Manual Entry");
    setManualCode("");
  };

  return (
    <div className="min-h-screen bg-[#fdfdfe] text-[#0f172a] antialiased selection:bg-[#00C896]/15 selection:text-[#008A66]">
      <OrganizerSidebar
        activeId="scanner"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <OrganizerHeader
        title="Scanner"
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        user={user}
      />

      <main className="xl:ml-64 pt-20 px-4 sm:px-6 md:px-8 pb-12 space-y-6">
        {/* Action Header */}
        <section className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f172a] tracking-tight">
              Ticket Scanner
            </h1>
            <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
              Live Door Admission &amp; QR Code Verification
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00C896] animate-pulse" />
            <select
              value={selectedGate}
              onChange={(e) => setSelectedGate(e.target.value)}
              className="h-10 px-3.5 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs font-bold text-[#0f172a] focus:outline-none focus:border-[#00C896]"
            >
              <option value="Gate 1 - Main Entrance">
                Gate 1 - Main Entrance
              </option>
              <option value="Gate 2 - VIP Access">
                Gate 2 - VIP Fast-track
              </option>
              <option value="Gate 3 - Backstage">Gate 3 - Backstage</option>
            </select>
          </div>
        </section>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Full-Width 2-Column Scanner + Activity Stream */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 5 cols: Viewfinder + Manual Code Check-In */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-xs flex flex-col items-center text-center space-y-4">
              <div className="relative w-full max-w-[280px] h-64 rounded-2xl border-2 border-dashed border-[#00C896] bg-[#00C896]/5 flex flex-col items-center justify-center p-4 overflow-hidden">
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#00C896]" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#00C896]" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#00C896]" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#00C896]" />

                <Camera className="w-12 h-12 text-[#00C896] animate-pulse mb-3" />
                <span className="text-xs font-bold text-[#0f172a]">
                  Point camera at Passqo QR
                </span>
                <span className="text-[11px] text-[#64748b] mt-1">
                  Laser active · Instant validation chime
                </span>
              </div>

              <button
                type="button"
                onClick={handleSimulateScan}
                className="w-full h-11 px-6 rounded-xl bg-[#00C896] hover:bg-[#00B083] text-white font-bold text-xs sm:text-sm shadow-xs transition-all cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Scan className="w-4 h-4" />
                <span>Simulate Ticket Scan</span>
              </button>

              {/* Last Verified Card */}
              <div className="w-full p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-left">
                <div className="w-9 h-9 rounded-full bg-[#00C896] text-white flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-emerald-900 truncate">
                    Pass Verified &amp; Checked In ✓
                  </p>
                  <p className="text-[11px] text-emerald-700 truncate">
                    {lastVerified.attendee} · {lastVerified.tier} ·{" "}
                    {lastVerified.code}
                  </p>
                </div>
                <span className="text-[11px] font-bold text-emerald-800 flex-shrink-0">
                  {lastVerified.gate}
                </span>
              </div>
            </div>

            {/* Manual Pass ID Entry */}
            <form
              onSubmit={handleManualVerify}
              className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-xs space-y-3"
            >
              <label className="block text-xs font-bold text-[#0f172a]">
                Manual Pass Lookup
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value)}
                    placeholder="Enter pass ID (e.g. PQ-88941)"
                    className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-xs font-mono text-[#0f172a] focus:outline-none focus:border-[#00C896]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 px-4 rounded-xl bg-[#0f172a] hover:bg-black text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  Verify
                </button>
              </div>
            </form>
          </div>

          {/* Right 7 cols: Live Gate Activity Stream */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
            <div className="p-4 sm:p-5 border-b border-[#f1f5f9] flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm sm:text-base text-[#0f172a]">
                Live Gate Activity Stream
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Realtime
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#f1f5f9] text-[11px] font-extrabold uppercase text-[#94a3b8] tracking-wider bg-[#f8fafc]">
                    <th className="py-3 px-4">Time</th>
                    <th className="py-3 px-4">Attendee</th>
                    <th className="py-3 px-4">Tier</th>
                    <th className="py-3 px-4">Pass Code</th>
                    <th className="py-3 px-4 text-right">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9] text-xs">
                  {stream.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-[#f8fafc] transition-colors"
                    >
                      <td className="py-3 px-4 text-[#94a3b8]">{item.time}</td>
                      <td className="py-3 px-4 font-bold text-[#0f172a]">
                        {item.attendee}
                      </td>
                      <td className="py-3 px-4 text-[#475569]">{item.tier}</td>
                      <td className="py-3 px-4 font-mono text-xs text-[#64748b]">
                        {item.code}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Valid ✓
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrganizerScannerPage;
