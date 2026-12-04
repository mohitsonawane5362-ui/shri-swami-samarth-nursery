"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Plant } from "@/types/database";

export default function AdminInventoryPage() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const load = async () => {
    const { data } = await createClient().from("plants").select("id, code, name_mr, stock_qty, sale_price").order("stock_qty");
    setPlants((data || []) as Plant[]);
  };
  useEffect(() => { load(); }, []);

  const updateStock = async (id: string, stock_qty: number) => {
    await createClient().from("plants").update({ stock_qty: Math.max(0, stock_qty) }).eq("id", id);
    load();
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <h1 className="text-2xl font-bold text-forest">साठा व्यवस्थापन</h1>
      <div className="bg-white rounded-2xl border border-sage divide-y divide-sage/60">
        {plants.map((p) => (
          <div key={p.id} className="p-4 flex items-center justify-between gap-4 text-sm">
            <div>
              <p className="font-semibold">{p.name_mr}</p>
              <p className="text-xs text-ink/55">{p.code}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => updateStock(p.id, p.stock_qty - 1)} className="px-3 py-1 rounded-lg bg-sage text-forest font-bold">-</button>
              <span className="w-10 text-center font-bold">{p.stock_qty}</span>
              <button type="button" onClick={() => updateStock(p.id, p.stock_qty + 1)} className="px-3 py-1 rounded-lg bg-sage text-forest font-bold">+</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
