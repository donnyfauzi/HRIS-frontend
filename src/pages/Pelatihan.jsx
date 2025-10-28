import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function Pelatihan() {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [pelatihanList, setPelatihanList] = useState([]);

  const [form, setForm] = useState({
    nama_pelatihan: "",
    penyelenggara: "",
    sertifikat: false,
    tahun: "",
  });

  useEffect(() => {
    try {
      const token = localStorage.getItem("auth_token");
      const userRaw = localStorage.getItem("auth_user");
      const user = userRaw ? JSON.parse(userRaw) : null;

      if (token && user) {
        setAuth({ token, ...user });
        fetchPelatihan(token);
      } else {
        setAuth(null);
      }
    } catch (e) {
      console.error(e);
      setAuth(null);
    }
  }, []);

  async function fetchPelatihan(token) {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_BASE}/me/pelatihan`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Gagal mengambil data pelatihan");
        setPelatihanList([]);
      } else {
        setPelatihanList(data || []);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!auth?.token) return;
    setSaving(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch(`${API_BASE}/me/pelatihan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Gagal menambahkan pelatihan");
      } else {
        setSuccessMsg("Pelatihan berhasil ditambahkan");
        setForm({
          nama_pelatihan: "",
          penyelenggara: "",
          sertifikat: false,
          tahun: "",
        });
        fetchPelatihan(auth.token);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-5xl space-y-6 px-4 py-6">
      {/* Form tambah pelatihan */}
      <section>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Header Section */}
          <div className="pb-4 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              Riwayat Pelatihan
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Tambahkan riwayat pelatihan, kursus, atau sertifikasi yang pernah Anda ikuti.
            </p>
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 text-sm text-white bg-slate-700 rounded-lg p-3">
              <svg
                className="w-5 h-5 flex-shrink-0 text-red-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="flex items-center gap-2 text-sm text-white bg-slate-700 rounded-lg p-3">
              <svg
                className="w-5 h-5 flex-shrink-0 text-blue-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{successMsg}</span>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2 sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700">
                Nama Pelatihan / Kursus <span className="text-red-500">*</span>
              </label>
              <input
                name="nama_pelatihan"
                value={form.nama_pelatihan}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                placeholder="Contoh: Web Development Bootcamp, React JS Advanced, dll"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Penyelenggara
              </label>
              <input
                name="penyelenggara"
                value={form.penyelenggara}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                placeholder="Nama lembaga/institusi penyelenggara"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Tahun <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="tahun"
                value={form.tahun}
                onChange={handleChange}
                required
                min="1950"
                max="2099"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                placeholder="2023"
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="sertifikat"
                  checked={form.sertifikat}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-slate-300 text-slate-600 focus:ring-2 focus:ring-slate-500 focus:ring-offset-0"
                />
                <span className="text-sm font-medium text-slate-700">
                  Memiliki sertifikat
                </span>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center rounded-lg bg-slate-600 text-white text-sm font-semibold px-6 py-3 hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
            >
              {saving ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                  Menyimpan...
                </>
              ) : (
                "Tambah Pelatihan"
              )}
            </button>
          </div>
        </form>
      </section>

      {/* List pelatihan */}
      {loading ? (
        <section className="py-6">
          <div className="flex items-center justify-center py-8">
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
            <span className="ml-3 text-sm text-slate-600">Memuat data...</span>
          </div>
        </section>
      ) : pelatihanList.length > 0 ? (
        <section className="py-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Daftar Riwayat Pelatihan
            </h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-700 text-white">
              {pelatihanList.length} Data
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {pelatihanList.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-slate-500">
                        {item.tahun}
                      </span>
                      {item.sertifikat && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          <svg
                            className="w-3 h-3"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Bersertifikat
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-2">
                      {item.nama_pelatihan}
                    </h3>
                    {item.penyelenggara && (
                      <p className="text-xs text-slate-600">
                        {item.penyelenggara}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="py-6">
          <div className="text-center py-8 text-sm text-slate-500">
            Belum ada data pelatihan. Silakan tambahkan melalui form di atas.
          </div>
        </section>
      )}
    </div>
  );
}

