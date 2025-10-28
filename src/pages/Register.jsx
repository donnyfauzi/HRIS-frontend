import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { saveAuth } from "../utils/auth.js";

const API_BASE = import.meta.env.VITE_API_BASE;

function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrMsg("");

    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrMsg(data.error || "Register gagal");
      } else {
        saveAuth({
          token: data.token,
          user: {
            id: data.userId,
            email: email,
            role: "user",
          },
        });

        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      setErrMsg("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 md:p-12">
  <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-xl p-10 md:p-12">
    <div className="mb-8 text-center">
      <div className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
        Create <span className="text-slate-600">Account</span>
      </div>
      <p className="mt-3 text-base md:text-lg text-slate-600">
        Daftar untuk mulai mengisi biodata kandidat
      </p>
    </div>

    {errMsg && (
      <div className="mb-6 flex items-center gap-2 text-base text-white bg-slate-700 rounded-xl p-4">
        <svg className="w-5 h-5 flex-shrink-0 text-red-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
        <span>{errMsg}</span>
      </div>
    )}

    <form className="space-y-6" onSubmit={handleSubmit}>
      <div>
        <label className="block text-base font-medium text-slate-800 mb-2">
          Email
        </label>
        <input
          type="email"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder-slate-400
                     focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-1 focus:border-slate-500 transition"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          autoComplete="email"
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-base font-medium text-slate-800 mb-2">
          Password
        </label>
        <input
          type="password"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder-slate-400
                     focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-1 focus:border-slate-500 transition"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          autoComplete="new-password"
          disabled={loading}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-slate-600 hover:bg-slate-500 disabled:opacity-60 disabled:cursor-not-allowed
                   text-white text-base md:text-lg font-semibold py-3.5 shadow-lg shadow-slate-200 transition"
      >
        {loading ? "Daftar..." : "Daftar"}
      </button>
    </form>

    <div className="text-center text-base text-slate-600 mt-8">
      Sudah punya akun?{" "}
      <Link
        to="/login"
        className="text-slate-600 font-semibold hover:underline"
      >
        Login
      </Link>
    </div>
  </div>
</div>
  );
}

export default Register;
