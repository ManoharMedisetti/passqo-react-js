import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

export function AdminLayout({
  activeId,
  title,
  searchQuery,
  onSearchChange,
  searchPlaceholder,
  toastMessage,
  children,
}) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] antialiased selection:bg-[#00C896]/20 selection:text-[#008A52]">
      <AdminSidebar
        activeId={activeId}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <AdminHeader
        title={title}
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        searchPlaceholder={searchPlaceholder}
      />

      <main className="xl:ml-64 pt-22 px-4 sm:px-6 md:px-8 pb-12 space-y-6 max-w-[1600px]">
        {toastMessage && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2.5 shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;
