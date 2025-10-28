import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { getAuthUser, getToken, clearAuth } from "../utils/auth.js";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    const token = getToken();
    const user = getAuthUser();
    if (token && user) {
      if (user.role !== "admin") {
        navigate("/dashboard");
        return;
      }
      setAuth({ token, ...user });
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const displayName = auth?.email ? auth.email.split("@")[0] : "Admin";
  const avatarInitial = displayName ? displayName.trim()[0].toUpperCase() : "A";

  function handleLogout() {
    clearAuth();
    navigate("/login");
  }

  if (!auth) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <svg
          className="animate-spin h-8 w-8 text-slate-600"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      </div>
    );
  }

  return (
    <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-xl font-bold text-slate-900">
              HRIS.<span className="text-slate-600">Admin</span>
            </div>
            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-700 text-white">
              Administrator
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-medium text-slate-900">
                {displayName}
              </div>
              <div className="text-xs text-slate-500">{auth.email}</div>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-700 text-white text-sm font-semibold">
              {avatarInitial}
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition text-sm"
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
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

