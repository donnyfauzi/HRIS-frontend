import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function Pekerjaan() {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [pekerjaanList, setPekerjaanList] = useState([]);

  const [form, setForm] = useState({
    nama_perusahaan: "",
    jabatan: "",
    mulai_kerja: "",
    selesai_kerja: "",
    pendapatan_terakhir: "",
    deskripsi: "",
  });

  useEffect(() => {
    try {
      const token = localStorage.getItem("auth_token");
      const userRaw = localStorage.getItem("auth_user");
      const user = userRaw ? JSON.parse(userRaw) : null;

      if (token && user) {
        setAuth({ token, ...user });
        fetchPekerjaan(token);
      } else {
        setAuth(null);
      }
    } catch (e) {
      console.error(e);
      setAuth(null);
    }
  }, []);

  async function fetchPekerjaan(token) {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_BASE}/me/pekerjaan`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Gagal mengambil data pekerjaan");
        setPekerjaanList([]);
      } else {
        setPekerjaanList(data || []);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!auth?.token) return;
    setSaving(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch(`${API_BASE}/me/pekerjaan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Gagal menambahkan pekerjaan");
      } else {
        setSuccessMsg("Pekerjaan berhasil ditambahkan");
        setForm({
          nama_perusahaan: "",
          jabatan: "",
          mulai_kerja: "",
          selesai_kerja: "",
          pendapatan_terakhir: "",
          deskripsi: "",
        });
        fetchPekerjaan(auth.token);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error");
    } finally {
      setSaving(false);
    }
  }

  function formatCurrency(value) {
    if (!value) return "-";
    return `Rp ${parseInt(value).toLocaleString("id-ID")}`;
  }

  function formatDate(dateString) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
    });
  }

  return (
    <div className="max-w-5xl space-y-6 px-4 py-6">
      {/* Form tambah pekerjaan */}
      <section>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Header Section */}
          <div className="pb-4 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              Riwayat Pekerjaan
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Tambahkan pengalaman kerja Anda sebelumnya.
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

          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Nama Perusahaan <span className="text-red-500">*</span>
                </label>
                <input
                  name="nama_perusahaan"
                  value={form.nama_perusahaan}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="PT. Contoh Indonesia"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Jabatan <span className="text-red-500">*</span>
                </label>
                <input
                  name="jabatan"
                  value={form.jabatan}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Software Engineer"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Mulai Kerja
                </label>
                <input
                  type="date"
                  name="mulai_kerja"
                  value={form.mulai_kerja}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Selesai Kerja
                </label>
                <input
                  type="date"
                  name="selesai_kerja"
                  value={form.selesai_kerja}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                />
                <p className="text-xs text-slate-500">
                  Kosongkan jika masih bekerja
                </p>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Pendapatan Terakhir (per bulan)
                </label>
                <input
                  type="number"
                  name="pendapatan_terakhir"
                  value={form.pendapatan_terakhir}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="5000000"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Deskripsi Pekerjaan
                </label>
                <textarea
                  name="deskripsi"
                  value={form.deskripsi}
                  onChange={handleChange}
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Jelaskan tanggung jawab dan pencapaian Anda..."
                />
              </div>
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
                "Tambah Pekerjaan"
              )}
            </button>
          </div>
        </form>
      </section>

      {/* List pekerjaan */}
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
      ) : pekerjaanList.length > 0 ? (
        <section className="py-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Daftar Riwayat Pekerjaan
            </h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-700 text-white">
              {pekerjaanList.length} Data
            </span>
          </div>

          <div className="space-y-4">
            {pekerjaanList.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      {item.jabatan}
                    </h3>
                    <p className="text-sm text-slate-600 mb-2">
                      {item.nama_perusahaan}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>
                        {formatDate(item.mulai_kerja)} -{" "}
                        {item.selesai_kerja
                          ? formatDate(item.selesai_kerja)
                          : "Sekarang"}
                      </span>
                    </div>
                  </div>
                  {item.pendapatan_terakhir && (
                    <div className="text-right">
                      <div className="text-xs text-slate-500 mb-1">
                        Pendapatan
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {formatCurrency(item.pendapatan_terakhir)}
                      </div>
                    </div>
                  )}
                </div>
                {item.deskripsi && (
                  <p className="text-sm text-slate-600 border-t border-slate-100 pt-3">
                    {item.deskripsi}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="py-6">
          <div className="text-center py-8 text-sm text-slate-500">
            Belum ada data pekerjaan. Silakan tambahkan melalui form di atas.
          </div>
        </section>
      )}
    </div>
  );
}

