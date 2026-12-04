"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { formatINR, getAvailability } from "@/lib/marathi";
import type { Plant } from "@/types/database";

export default function AdminPlantsPage() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("plants")
      .select("*, category:categories(*), images:plant_images(*)")
      .order("created_at", { ascending: false });
    setPlants((data || []) as Plant[]);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`तुम्हाला "${name}" हे झाड कायमचे काढायचे आहे का?`)) return;
    const supabase = createClient();
    await supabase.from("plants").delete().eq("id", id);
    setMessage("झाड यशस्वीरित्या काढण्यात आले.");
    load();
  };

  const handleClearDemo = async () => {
    if (!confirm("सर्व नमुना (Demo) झाडे कायमची काढायची आहेत का?")) return;
    const res = await fetch("/api/admin/clear-demo", { method: "POST" });
    if (res.ok) {
      setMessage("सर्व नमुना झाडे काढण्यात आली आहेत.");
      load();
    }
  };

  const filtered = plants.filter((p) =>
    `${p.name_mr} ${p.code}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-forest">सर्व झाडे ({plants.length})</h1>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleClearDemo}
            className="px-4 py-2 rounded-xl border border-red-300 text-red-700 text-sm font-medium bg-white"
          >
            सर्व नमुना झाडे काढा
          </button>
          <Link
            href="/admin/plants/new"
            className="px-4 py-2 rounded-xl bg-forest text-white text-sm font-semibold"
          >
            + नवीन झाड जोडा
          </Link>
        </div>
      </div>

      {message && (
        <div className="p-3 rounded-xl bg-sage text-forest text-sm font-medium">{message}</div>
      )}

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="झाडाचे नाव किंवा क्रमांक शोधा..."
        className="w-full max-w-md px-4 py-2.5 rounded-xl bg-white border border-sage text-sm"
      />

      <div className="bg-white rounded-2xl border border-sage overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-sage/50 text-forest">
            <tr>
              <th className="p-3">झाड</th>
              <th className="p-3">किंमत</th>
              <th className="p-3">साठा</th>
              <th className="p-3">स्थिती</th>
              <th className="p-3">कृती</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sage/60">
            {filtered.map((p) => (
              <tr key={p.id}>
                <td className="p-3 font-medium">
                  {p.name_mr} <span className="text-xs text-ink/50">({p.code})</span>
                </td>
                <td className="p-3">{formatINR(p.sale_price)}</td>
                <td className="p-3">{p.stock_qty} ({getAvailability(p.stock_qty).label})</td>
                <td className="p-3">{p.status === "published" ? "प्रकाशित" : "मसुदा"}</td>
                <td className="p-3 space-x-2">
                  <Link href={`/plants/${p.slug}`} className="text-leaf hover:underline">पाहा</Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id, p.name_mr)}
                    className="text-red-700 hover:underline"
                  >
                    काढा
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
