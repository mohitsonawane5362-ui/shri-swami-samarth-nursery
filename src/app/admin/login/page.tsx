"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sprout } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "ईमेल किंवा पासवर्ड चुकीचा आहे.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("सर्व्हरशी संपर्क होऊ शकला नाही.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-sage shadow-sm max-w-md w-full p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-forest text-white mx-auto flex items-center justify-center">
            <Sprout className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-forest">प्रशासक लॉगिन</h1>
          <p className="text-sm text-ink/65">श्री स्वामी समर्थ रोपवाटिका व्यवस्थापन</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1">ईमेल पत्ता</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-sage text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">पासवर्ड</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-sage text-sm"
            />
          </div>

          {error && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3 rounded-xl">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-forest text-white font-semibold text-sm hover:bg-forest/90 disabled:opacity-60"
          >
            {loading ? "लॉगिन होत आहे..." : "लॉगिन करा"}
          </button>
        </form>
      </div>
    </div>
  );
}
