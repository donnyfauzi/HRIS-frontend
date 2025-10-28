import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function Pendidikan() {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [pendidikanList, setPendidikanList] = useState([]);

  const [form, setForm] = useState({
    jenjang: "",
    institusi: "",
    jurusan: "",
    tahun_lulus: "",
    ipk: "",
  });

  useEffect(() => {
    try {
      const token = localStorage.getItem("auth_token");
      const userRaw = localStorage.getItem("auth_user");
      const user = userRaw ? JSON.parse(userRaw) : null;

      if (token && user) {
        setAuth({ token, ...user });
        fetchPendidikan(token);
      } else {
        setAuth(null);
      }
    } catch (e) {
      console.error(e);
      setAuth(null);
    }
  }, []);

  async function fetchPendidikan(token) {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_BASE}/me/pendidikan`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Gagal mengambil data pendidikan");
        setPendidikanList([]);
      } else {
        setPendidikanList(data || []);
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
      const res = await fetch(`${API_BASE}/me/pendidikan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Gagal menambahkan pendidikan");
      } else {
        setSuccessMsg("Pendidikan berhasil ditambahkan");
        setForm({
          jenjang: "",
          institusi: "",
          jurusan: "",
          tahun_lulus: "",
          ipk: "",
        });
        fetchPendidikan(auth.token);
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
      {/* Form tambah pendidikan */}
      <section>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Header Section */}
          <div className="pb-4 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              Riwayat Pendidikan
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Tambahkan riwayat pendidikan formal Anda.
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
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Jenjang <span className="text-red-500">*</span>
              </label>
              <select
                name="jenjang"
                value={form.jenjang}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm bg-white focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
              >
                <option value="">Pilih Jenjang</option>
                <option value="SD">SD</option>
                <option value="SMP">SMP</option>
                <option value="SMA">SMA</option>
                <option value="SMK">SMK</option>
                <option value="D3">D3</option>
                <option value="S1">S1</option>
                <option value="S2">S2</option>
                <option value="S3">S3</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Nama Institusi <span className="text-red-500">*</span>
              </label>
              <input
                name="institusi"
                value={form.institusi}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                placeholder="Nama sekolah / universitas"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Jurusan
              </label>
              <input
                name="jurusan"
                value={form.jurusan}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                placeholder="Nama jurusan / program studi"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Tahun Lulus <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="tahun_lulus"
                value={form.tahun_lulus}
                onChange={handleChange}
                required
                min="1950"
                max="2099"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                placeholder="2020"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                IPK / Nilai Rata-rata
              </label>
              <input
                type="number"
                step="0.01"
                name="ipk"
                value={form.ipk}
                onChange={handleChange}
                min="0"
                max="4"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                placeholder="3.50"
              />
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
                "Tambah Pendidikan"
              )}
            </button>
          </div>
        </form>
      </section>

      {/* List pendidikan */}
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
      ) : pendidikanList.length > 0 ? (
        <section className="py-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Daftar Riwayat Pendidikan
            </h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-700 text-white">
              {pendidikanList.length} Data
            </span>
          </div>

          <div className="space-y-4">
            {pendidikanList.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-700">
                        {item.jenjang}
                      </span>
                      <span className="text-sm text-slate-500">
                        {item.tahun_lulus}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      {item.institusi}
                    </h3>
                    {item.jurusan && (
                      <p className="text-sm text-slate-600 mb-1">
                        {item.jurusan}
                      </p>
                    )}
                    {item.ipk && (
                      <p className="text-sm text-slate-500">
                        IPK: {parseFloat(item.ipk).toFixed(2)}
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
            Belum ada data pendidikan. Silakan tambahkan melalui form di atas.
          </div>
        </section>
      )}
    </div>
  );
}

