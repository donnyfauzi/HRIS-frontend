import { Home, UserRound, GraduationCap, BriefcaseBusiness, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getAuthUser, clearAuth } from "../utils/auth.js";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const authUser = getAuthUser(); // {id, email, role}

  const navItems = [
    { to: "/dashboard", label: "Overview", icon: <Home className="h-5 w-5" /> },
    { to: "/dashboard/biodata", label: "Biodata", icon: <UserRound className="h-5 w-5" /> },
    { to: "/dashboard/pendidikan", label: "Pendidikan", icon: <GraduationCap className="h-5 w-5" /> },
    { to: "/dashboard/pekerjaan", label: "Pekerjaan", icon: <BriefcaseBusiness className="h-5 w-5" /> },
  ];

  function handleLogout() {
    clearAuth();
    navigate("/login");
  }

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-slate-700">
        <div className="text-lg font-semibold leading-tight">
          HRIS<span className="text-indigo-400">.App</span>
        </div>
        <div className="text-xs text-slate-400">Employee Onboarding</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => {
          const active = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={[
                "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition",
                active
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              ].join(" ")}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer / user info */}
      <div className="px-3 py-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl py-2 transition"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>

        <div className="mt-4 text-[11px] text-slate-500 text-center leading-snug">
          <div className="font-medium text-slate-300">Logged in as</div>
          <div className="truncate text-slate-400">
            {authUser?.email || "-"}
          </div>
          <div className="text-indigo-400 font-semibold uppercase text-[10px] tracking-wide mt-1">
            ROLE: {authUser?.role || "?"}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
