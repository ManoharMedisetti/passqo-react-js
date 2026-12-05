import { useState } from "react";
import { Ban, CheckCircle } from "lucide-react";
import { AdminLayout } from "../components/AdminLayout";
import { AdminPageHeader, AdminFilterTabs, AdminStatusBadge } from "../components/AdminUi";
import { INITIAL_USERS } from "../data/adminMockData";

export function AdminUsersPage() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [roleFilter, setRoleFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const filtered = users.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q);
    return matchesRole && matchesSearch;
  });

  const toggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        const next = u.status === "active" ? "suspended" : "active";
        showToast(`${u.name} account ${next === "suspended" ? "suspended" : "reactivated"}.`);
        return { ...u, status: next };
      })
    );
  };

  return (
    <AdminLayout
      activeId="users"
      title="Users Directory"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Search name, email, city..."
      toastMessage={toast}
    >
      <AdminPageHeader
        title="Platform Users & Attendees"
        subtitle="Manage attendee, organiser, and admin accounts across PassQo."
        actions={
          <AdminFilterTabs
            activeId={roleFilter}
            onChange={setRoleFilter}
            tabs={[
              { id: "all", label: "All", count: users.length },
              {
                id: "ATTENDEE",
                label: "Attendees",
                count: users.filter((u) => u.role === "ATTENDEE").length,
              },
              {
                id: "ORGANIZER",
                label: "Organisers",
                count: users.filter((u) => u.role === "ORGANIZER").length,
              },
              {
                id: "ADMIN",
                label: "Admins",
                count: users.filter((u) => u.role === "ADMIN").length,
              },
            ]}
          />
        }
      />

      <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#f1f5f9] text-[11px] font-bold uppercase text-[#94a3b8] tracking-wider bg-[#fafafa]">
                <th className="py-3.5 px-5">User</th>
                <th className="py-3.5 px-5">Role</th>
                <th className="py-3.5 px-5">City</th>
                <th className="py-3.5 px-5">Tickets</th>
                <th className="py-3.5 px-5">Lifetime Spend</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-[11px] font-bold flex-shrink-0">
                        {user.name
                          .split(" ")
                          .map((p) => p[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-[#0f172a] text-sm">{user.name}</p>
                        <p className="text-[11px] text-[#64748b]">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[#0f172a] font-mono text-[11px] font-semibold">
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-[#475569]">{user.city}</td>
                  <td className="py-4 px-5 font-mono font-semibold text-[#0f172a]">
                    {user.ticketsBought}
                  </td>
                  <td className="py-4 px-5 font-bold text-[#0f172a]">{user.lifetimeSpend}</td>
                  <td className="py-4 px-5">
                    <AdminStatusBadge status={user.status} />
                  </td>
                  <td className="py-4 px-5 text-right">
                    {user.role !== "ADMIN" ? (
                      <button
                        type="button"
                        onClick={() => toggleUserStatus(user.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 border cursor-pointer transition-colors ${
                          user.status === "active"
                            ? "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200"
                            : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200"
                        }`}
                      >
                        {user.status === "active" ? (
                          <>
                            <Ban className="w-3.5 h-3.5" />
                            <span>Suspend</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>Activate</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="text-[11px] font-mono text-[#94a3b8]">Protected</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminUsersPage;
