import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function AdminCandidateDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    fetchCandidateDetail();
  }, [id]);

  async function fetchCandidateDetail() {
    setLoading(true);
    setErrorMsg("");
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        navigate("/login");
        return;
      }

      const res = await fetch(`${API_BASE}/admin/candidates/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Gagal mengambil detail kandidat");
        setCandidate(null);
      } else {
        setCandidate(data);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error");
    } finally {
      setLoading(false);
    }
  }

  function formatDate(dateString) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function formatCurrency(value) {
    if (!value) return "-";
    return `Rp ${parseInt(value).toLocaleString("id-ID")}`;
  }

  if (loading) {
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
        <span className="ml-3 text-sm text-slate-600">Memuat data...</span>
      </div>
    );
  }

  if (errorMsg || !candidate) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <button
          onClick={() => navigate("/admin/candidates")}
          className="mb-4 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </button>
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
          <span>{errorMsg || "Data tidak ditemukan"}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/admin/candidates")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {candidate.nama_lengkap}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Detail Kandidat
            </p>
          </div>
        </div>
      </div>

      {/* Biodata Section */}
      <section className="bg-white rounded-lg border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
          Biodata Pribadi
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <InfoItem label="Posisi Dilamar" value={candidate.posisi_dilamar} />
          <InfoItem label="Nama Lengkap" value={candidate.nama_lengkap} />
          <InfoItem label="No. KTP" value={candidate.no_ktp} />
          <InfoItem
            label="Tempat / Tanggal Lahir"
            value={`${candidate.tempat_lahir || "-"}, ${formatDate(
              candidate.tanggal_lahir
            )}`}
          />
          <InfoItem
            label="Jenis Kelamin"
            value={
              candidate.jenis_kelamin === "L"
                ? "Laki-Laki"
                : candidate.jenis_kelamin === "P"
                ? "Perempuan"
                : candidate.jenis_kelamin || "-"
            }
          />
          <InfoItem label="Agama" value={candidate.agama} />
          <InfoItem label="Golongan Darah" value={candidate.golongan_darah} />
          <InfoItem label="Status Perkawinan" value={candidate.status_perkawinan} />
          <InfoItem label="Alamat KTP" value={candidate.alamat_ktp} fullWidth />
          <InfoItem label="Alamat Tinggal" value={candidate.alamat_tinggal} fullWidth />
          <InfoItem label="Email" value={candidate.email} />
          <InfoItem label="No. Telp" value={candidate.no_telp} />
          <InfoItem label="Kontak Darurat" value={candidate.kontak_darurat} fullWidth />
          <InfoItem label="Skill" value={candidate.skill} fullWidth />
          <InfoItem
            label="Bersedia Ditempatkan?"
            value={candidate.bersedia_ditempatkan}
          />
          <InfoItem
            label="Gaji Diharapkan"
            value={formatCurrency(candidate.gaji_diharapkan)}
          />
        </div>
      </section>

      {/* Pendidikan Section */}
      <section className="bg-white rounded-lg border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
          Riwayat Pendidikan
        </h2>
        {candidate.Pendidikans && candidate.Pendidikans.length > 0 ? (
          <div className="space-y-4">
            {candidate.Pendidikans.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 rounded-lg p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-700">
                    {item.jenjang}
                  </span>
                  <span className="text-sm text-slate-500">{item.tahun_lulus}</span>
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-1">
                  {item.institusi}
                </h3>
                {item.jurusan && (
                  <p className="text-sm text-slate-600 mb-1">{item.jurusan}</p>
                )}
                {item.ipk && (
                  <p className="text-sm text-slate-500">
                    IPK: {parseFloat(item.ipk).toFixed(2)}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">Belum ada data pendidikan</p>
        )}
      </section>

      {/* Pelatihan Section */}
      <section className="bg-white rounded-lg border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
          Riwayat Pelatihan
        </h2>
        {candidate.Pelatihans && candidate.Pelatihans.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-4">
            {candidate.Pelatihans.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 rounded-lg p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-slate-500">
                    {item.tahun}
                  </span>
                  {item.sertifikat && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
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
                  <p className="text-xs text-slate-600">{item.penyelenggara}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">Belum ada data pelatihan</p>
        )}
      </section>

      {/* Pekerjaan Section */}
      <section className="bg-white rounded-lg border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
          Riwayat Pekerjaan
        </h2>
        {candidate.Pekerjaans && candidate.Pekerjaans.length > 0 ? (
          <div className="space-y-4">
            {candidate.Pekerjaans.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 rounded-lg p-4"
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
        ) : (
          <p className="text-sm text-slate-500">Belum ada data pekerjaan</p>
        )}
      </section>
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

