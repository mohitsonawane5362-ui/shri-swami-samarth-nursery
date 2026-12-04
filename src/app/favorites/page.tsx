"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { PlantCard } from "@/components/PlantCard";
import type { Plant } from "@/types/database";

export default function FavoritesPage() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const ids: string[] = JSON.parse(localStorage.getItem("hirvai_favorites") || "[]");
        if (ids.length === 0) {
          setPlants([]);
          setLoading(false);
          return;
        }
        const supabase = createClient();
        const { data } = await supabase
          .from("plants")
          .select("*, category:categories(*), images:plant_images(*)")
          .in("id", ids)
          .eq("status", "published");
        setPlants((data || []) as Plant[]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <main className="max-w-7xl mx-auto w-full px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-forest">आवडती झाडे</h1>
        <Link href="/plants" className="text-sm font-semibold text-leaf hover:underline">
          सर्व झाडे पाहा
        </Link>
      </div>
      {loading ? (
        <p className="text-sm text-ink/70">माहिती लोड होत आहे...</p>
      ) : plants.length === 0 ? (
        <div className="bg-white rounded-2xl border border-sage p-10 text-center space-y-3">
          <p className="font-bold text-forest">तुम्ही अद्याप कोणतेही झाड आवडत्या यादीत जतन केलेले नाही.</p>
          <Link href="/plants" className="inline-block px-5 py-2.5 rounded-xl bg-forest text-white text-sm font-semibold">
            झाडे पाहा
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {plants.map((p) => (
            <PlantCard key={p.id} plant={p} />
          ))}
        </div>
      )}
    </main>
  );
}
