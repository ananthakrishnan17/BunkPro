import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axiosClient";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      // call API - make sure backend /auth/login exists
      const res = await api.post("/auth/login", { username, password });
      // expected { accessToken, user }
      const token = res.data?.accessToken || res.data?.token;
      if (token) {
        localStorage.setItem("token", token);
        navigate("/dashboard");
      } else {
        // fallback: if backend not ready, allow test user admin/admin123 client-side
        if (username === "admin" && password === "admin123") {
          localStorage.setItem("token", "dev-admin-token");
          navigate("/dashboard");
        } else {
          setErr("Login failed: invalid credentials");
        }
      }
    } catch (e: any) {
      // if backend not present, allow dev login for admin/admin123
      if (username === "admin" && password === "admin123") {
        localStorage.setItem("token", "dev-admin-token");
        navigate("/dashboard");
      } else {
        setErr(e?.response?.data?.message || "Server error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* left image panel */}
      <div className="w-1/2 hidden lg:flex items-center justify-center bg-gradient-to-b from-gray-800 to-gray-900 p-10">
        <div className="max-w-md text-center">
          <h1 className="text-4xl font-bold mb-4">BunkPro</h1>
          <p className="text-gray-400">
            Modern petrol bunk management — Dashboard, Stocks, Sales & Reports.
          </p>
          <div className="mt-8">
            <div className="h-48 w-full rounded-xl bg-gradient-to-r from-accent-500 to-purple-600 opacity-30" />
          </div>
        </div>
      </div>

      {/* right form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-gray-800/60 border border-gray-700 rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-semibold mb-2">Welcome to BunkPro</h2>
          <p className="text-sm text-gray-400 mb-6">Sign in to continue</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Username</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-500"
                placeholder="admin"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-500"
                placeholder="••••••••"
                required
              />
            </div>

            {err && <div className="text-sm text-red-400">{err}</div>}

            <button
              type="submit"
              className="w-full py-2 rounded bg-accent-500 hover:bg-accent-600 text-white font-medium disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <div className="text-xs text-gray-400 text-center mt-2">
              Use <strong>admin / admin123</strong> if backend not connected
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
