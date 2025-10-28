import { useState, useEffect } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { getAuthUser, getToken, clearAuth } from "../utils/auth.js";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [auth, setAuth] = useState(() => {
    const token = getToken();
    const user = getAuthUser();
    if (token && user) {
      return { token, ...user };
    }
    return null;
  });

  useEffect(() => {
    if (!auth) {
      navigate("/login");
    }
  }, [auth, navigate]);

  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleMobileNav = () => setMobileOpen(o => !o);
  const closeMobileNav = () => setMobileOpen(false);

  const displayName =
    auth?.name ||
    auth?.nama_lengkap ||
    (auth?.email ? auth.email.split("@")[0] : "User");

  const roleLabel = (auth?.role || "user").toUpperCase();
  const avatarInitial = displayName
    ? displayName.trim()[0].toUpperCase()
    : "U";

  function handleLogout() {
    clearAuth();
    navigate("/login");
  }

  const navItems = [
    { to: "/dashboard/biodata", label: "Biodata", icon: "biodata" },
    { to: "/dashboard/pendidikan", label: "Pendidikan", icon: "pendidikan" },
    { to: "/dashboard/pelatihan", label: "Pelatihan", icon: "pelatihan" },
    { to: "/dashboard/pekerjaan", label: "Pekerjaan", icon: "pekerjaan" },
  ];

  function getPageTitle() {
    if (location.pathname.startsWith("/dashboard/biodata")) {
      return {
        title: "Biodata",
        desc: "Data Pribadi",
      };
    }
    if (location.pathname.startsWith("/dashboard/pendidikan")) {
      return {
        title: "Pendidikan",
        desc: "Riwayat Pendidikan Terakhir",
      };
    }
    if (location.pathname.startsWith("/dashboard/pelatihan")) {
      return {
        title: "Pelatihan",
        desc: "Riwayat Pelatihan & Sertifikasi",
      };
    }
    if (location.pathname.startsWith("/dashboard/pekerjaan")) {
      return {
        title: "Pekerjaan",
        desc: "Riwayat Pengalaman Kerja",
      };
    }
    return {
      title: "Dashboard",
      desc: "Ringkasan data kamu.",
    };
  }

  const headerInfo = getPageTitle();

  function NavIcon({ type }) {
    const base = "w-4 h-4 stroke-current";
    switch (type) {
      case "biodata":
        return (
          <svg
            className={base}
            fill="none"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path
              d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3 0-6 1.5-6 3v2h12v-2c0-1.5-3-3-6-3Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case "pendidikan":
        return (
          <svg
            className={base}
            fill="none"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path
              d="M3 7 12 3l9 4-9 4-9-4Zm3 4v5c0 1 3 2 6 2s6-1 6-2v-5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case "pelatihan":
        return (
          <svg
            className={base}
            fill="none"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case "pekerjaan":
        return (
          <svg
            className={base}
            fill="none"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path
              d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 9h16v10H4V9Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      default:
        return null;
    }
  }

  function navClass(path) {
    const active = location.pathname.startsWith(path);
    return [
      "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium",
      active
        ? "bg-slate-700 text-white"
        : "text-slate-200 hover:bg-slate-800 hover:text-white",
    ].join(" ");
  }

  function SidebarInner() {
    return (
      <div className="flex h-full flex-col bg-slate-900 text-slate-100">
        {/* brand */}
        <div className="px-4 py-4 border-b border-slate-800">
          <div className="text-sm font-semibold text-white leading-tight">
            HRIS.<span className="text-indigo-300">App</span>
          </div>
          <div className="text-[11px] text-slate-400">
            Employee Onboarding
          </div>
        </div>

        {/* nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1 text-sm">
          {navItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeMobileNav}
              className={navClass(item.to)}
            >
              <NavIcon type={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* footer */}
        <div className="border-t border-slate-800 p-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-100 px-3 py-2 text-[12px] font-medium transition"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                d="M15 12H3m0 0 4-4m-4 4 4 4M21 3v18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-slate-100 flex text-slate-900 overflow-hidden">
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:shrink-0 lg:bg-slate-900 lg:text-slate-100">
        <SidebarInner />
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={closeMobileNav}
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 w-64 max-w-[80%] lg:hidden",
          "transform transition-transform duration-200 ease-out",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        aria-hidden={!mobileOpen}
      >
        <SidebarInner />
      </aside>

      <div className="flex flex-1 flex-col bg-white min-w-0 overflow-hidden">
        <header className="flex-shrink-0 border-b border-slate-200 px-4 py-3 flex items-start justify-between bg-white">
          <div className="flex items-start gap-3">
            <button
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 active:bg-slate-100"
              onClick={toggleMobileNav}
              aria-label="Toggle navigation"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                strokeWidth={1.5}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div>
              <div className="text-[13px] font-semibold text-slate-900">
                {headerInfo.title}
              </div>
              <div className="text-[11px] text-slate-500">
                {headerInfo.desc}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col text-right leading-tight">
              <div className="text-xs font-medium text-slate-700 max-w-[200px] truncate">
                {auth?.email || displayName}
              </div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wide">{roleLabel}</div>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-700 text-white text-sm font-semibold">
              {avatarInitial}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-50">
          <div className="p-4 sm:p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
