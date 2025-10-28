import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function Biodata() {
  const [auth, setAuth] = useState(null);

  const [loadingFetch, setLoadingFetch] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [form, setForm] = useState({
    posisi_dilamar: "",
    nama_lengkap: "",
    no_ktp: "",
    tempat_lahir: "",
    tanggal_lahir: "",
    jenis_kelamin: "L", // default L or P
    agama: "",
    golongan_darah: "",
    status_perkawinan: "",
    alamat_ktp: "",
    alamat_tinggal: "",
    email: "",
    no_telp: "",
    kontak_darurat: "",
    skill: "",
    bersedia_ditempatkan: "YA", // YA/TIDAK
    gaji_diharapkan: "",
  });

  const [savedData, setSavedData] = useState(null);

  useEffect(() => {
    try {
      const token = localStorage.getItem("auth_token");
      const userRaw = localStorage.getItem("auth_user");
      const user = userRaw ? JSON.parse(userRaw) : null;
      
      if (token && user) {
        setAuth({ token, ...user });
        fetchBiodata(token);
      } else {
        setAuth(null);
      }
    } catch (e) {
      console.error(e);
      setAuth(null);
    }
  }, []);

  async function fetchBiodata(token) {
    setLoadingFetch(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_BASE}/me/biodata`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (!res.ok) {
        setSavedData(null);
      } else {
        setSavedData(data || null);

        if (data) {
          setForm({
            posisi_dilamar: data.posisi_dilamar || "",
            nama_lengkap: data.nama_lengkap || "",
            no_ktp: data.no_ktp || "",
            tempat_lahir: data.tempat_lahir || "",
            tanggal_lahir: data.tanggal_lahir
              ? data.tanggal_lahir.slice(0, 10)
              : "",
            jenis_kelamin: data.jenis_kelamin || "L",
            agama: data.agama || "",
            golongan_darah: data.golongan_darah || "",
            status_perkawinan: data.status_perkawinan || "",
            alamat_ktp: data.alamat_ktp || "",
            alamat_tinggal: data.alamat_tinggal || "",
            email: data.email || "",
            no_telp: data.no_telp || "",
            kontak_darurat: data.kontak_darurat || "",
            skill: data.skill || "",
            bersedia_ditempatkan: data.bersedia_ditempatkan || "YA",
            gaji_diharapkan: data.gaji_diharapkan || "",
          });
        }
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Gagal mengambil biodata");
    } finally {
      setLoadingFetch(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({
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
      const res = await fetch(`${API_BASE}/me/biodata`, {
        method: "POST", // kita pakai upsertMine di backend (POST/PUT sama aja selama controller nerima)
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Gagal menyimpan biodata");
      } else {
        setSuccessMsg("Biodata tersimpan");
        setSavedData(data); // update preview bawah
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
      {/* form card */}
      <section>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Header Section */}
          <div className="pb-4 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              Form Biodata Pelamar
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Lengkapi data pribadi sesuai KTP dan kondisi terkini.
            </p>
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 text-sm text-white bg-slate-700 rounded-lg p-3">
              <svg className="w-5 h-5 flex-shrink-0 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span>{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="flex items-center gap-2 text-sm text-white bg-slate-700 rounded-lg p-3">
              <svg className="w-5 h-5 flex-shrink-0 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{successMsg}</span>
            </div>
          )}

          {/* Informasi Posisi */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Posisi yang Dilamar</h3>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Posisi yang dilamar
              </label>
              <input
                name="posisi_dilamar"
                value={form.posisi_dilamar}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                placeholder="System Analyst / Programmer / dll"
              />
            </div>
          </div>

          {/* Data Pribadi */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Data Pribadi</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Nama lengkap
                </label>
                <input
                  name="nama_lengkap"
                  value={form.nama_lengkap}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Nama sesuai KTP"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  No. KTP
                </label>
                <input
                  name="no_ktp"
                  value={form.no_ktp}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="16 digit KTP"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Tempat lahir
                </label>
                <input
                  name="tempat_lahir"
                  value={form.tempat_lahir}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Jakarta"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Tanggal lahir
                </label>
                <input
                  type="date"
                  name="tanggal_lahir"
                  value={form.tanggal_lahir}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Jenis kelamin
                </label>
                <select
                  name="jenis_kelamin"
                  value={form.jenis_kelamin}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm bg-white focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                >
                  <option value="L">Laki-Laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Agama
                </label>
                <input
                  name="agama"
                  value={form.agama}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Islam / Kristen / Hindu / ..."
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Golongan darah
                </label>
                <input
                  name="golongan_darah"
                  value={form.golongan_darah}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="A / B / AB / O"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Status Perkawinan
                </label>
                <input
                  name="status_perkawinan"
                  value={form.status_perkawinan}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Lajang / Menikah"
                />
              </div>
            </div>
          </div>

          {/* Alamat & Kontak */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Alamat & Kontak</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Alamat KTP
                </label>
                <textarea
                  name="alamat_ktp"
                  value={form.alamat_ktp}
                  onChange={handleChange}
                  rows={2}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Alamat sesuai KTP"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Alamat Tinggal Sekarang
                </label>
                <textarea
                  name="alamat_tinggal"
                  value={form.alamat_tinggal}
                  onChange={handleChange}
                  rows={2}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Alamat domisili sekarang"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Email
                  </label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    No. Telp
                  </label>
                  <input
                    name="no_telp"
                    value={form.no_telp}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                    placeholder="0812xxxxxxx"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Orang terdekat yang dapat dihubungi
                </label>
                <input
                  name="kontak_darurat"
                  value={form.kontak_darurat}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Nama & nomor telp keluarga / kerabat"
                />
              </div>
            </div>
          </div>

          {/* Skill & Preferensi */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Skill & Preferensi</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Skill
                </label>
                <textarea
                  name="skill"
                  value={form.skill}
                  onChange={handleChange}
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  placeholder="Tuliskan keahlian/keterampilan kamu"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Bersedia ditempatkan di seluruh kantor perusahaan?
                  </label>
                  <select
                    name="bersedia_ditempatkan"
                    value={form.bersedia_ditempatkan}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm bg-white focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                  >
                    <option value="YA">YA</option>
                    <option value="TIDAK">TIDAK</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Penghasilan yang diharapkan (per bulan)
                  </label>
                  <input
                    name="gaji_diharapkan"
                    value={form.gaji_diharapkan}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
                    placeholder="contoh: 8000000"
                  />
                </div>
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
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Menyimpan...
                </>
              ) : (
                "Simpan Biodata"
              )}
            </button>
          </div>
        </form>
      </section>

      {/* preview card */}
      {loadingFetch ? (
        <section className="py-6">
          <div className="flex items-center justify-center py-8">
            <svg className="animate-spin h-8 w-8 text-slate-600" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="ml-3 text-sm text-slate-600">Memuat data...</span>
          </div>
        </section>
      ) : savedData ? (
        <section className="py-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Ringkasan Biodata
            </h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-700 text-white">
              <svg className="w-3 h-3 mr-1 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Tersimpan
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Posisi */}
            <InfoItem label="Posisi Dilamar" value={savedData.posisi_dilamar} />
            
            {/* Data Pribadi */}
            <InfoItem label="Nama Lengkap" value={savedData.nama_lengkap} />
            <InfoItem label="No. KTP" value={savedData.no_ktp} />
            <InfoItem 
              label="Tempat / Tanggal Lahir" 
              value={`${savedData.tempat_lahir || "-"}, ${
                savedData.tanggal_lahir
                  ? new Date(savedData.tanggal_lahir).toLocaleDateString('id-ID', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })
                  : "-"
              }`}
            />
            <InfoItem 
              label="Jenis Kelamin" 
              value={
                savedData.jenis_kelamin === "L"
                  ? "Laki-Laki"
                  : savedData.jenis_kelamin === "P"
                  ? "Perempuan"
                  : savedData.jenis_kelamin || "-"
              }
            />
            <InfoItem label="Agama" value={savedData.agama} />
            <InfoItem label="Golongan Darah" value={savedData.golongan_darah} />
            <InfoItem label="Status Perkawinan" value={savedData.status_perkawinan} />
            
            {/* Alamat */}
            <InfoItem label="Alamat KTP" value={savedData.alamat_ktp} fullWidth />
            <InfoItem label="Alamat Tinggal" value={savedData.alamat_tinggal} fullWidth />
            
            {/* Kontak */}
            <InfoItem label="Email" value={savedData.email} />
            <InfoItem label="No. Telp" value={savedData.no_telp} />
            <InfoItem label="Kontak Darurat" value={savedData.kontak_darurat} fullWidth />
            
            {/* Skill & Preferensi */}
            <InfoItem label="Skill" value={savedData.skill} fullWidth />
            <InfoItem 
              label="Bersedia Ditempatkan?" 
              value={savedData.bersedia_ditempatkan}
            />
            <InfoItem 
              label="Gaji Diharapkan" 
              value={savedData.gaji_diharapkan ? `Rp ${parseInt(savedData.gaji_diharapkan).toLocaleString('id-ID')}` : "-"}
            />
          </div>
        </section>
      ) : null}
    </div>
  );
}

function InfoItem({ label, value, fullWidth = false }) {
  return (
    <div className={fullWidth ? "md:col-span-2" : ""}>
      <dt className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
        {label}
      </dt>
      <dd className="text-sm text-slate-900 break-words">
        {value && value !== "" ? value : <span className="text-slate-400">-</span>}
      </dd>
    </div>
  );
}
