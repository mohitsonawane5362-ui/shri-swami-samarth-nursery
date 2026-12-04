"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Category } from "@/types/database";

export default function AdminCategoriesPage() {
  const [cats, setCats] = useState<Category[]>([]);
  const [name, setName] = useState("");

  const load = async () => {
    const { data } = await createClient().from("categories").select("*").order("sort_order");
    setCats((data || []) as Category[]);
  };
  useEffect(() => { load(); }, []);

  const addCat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const slug = `cat-${Date.now().toString(36)}`;
    await createClient().from("categories").insert({ name_mr: name.trim(), slug, sort_order: cats.length + 1 });
    setName("");
    load();
  };

  const removeCat = async (id: string) => {
    await createClient().from("categories").delete().eq("id", id);
    load();
  };

  return (
    <div className="space-y-5 max-w-2xl">
      <h1 className="text-2xl font-bold text-forest">झाडांचे प्रकार</h1>
      <form onSubmit={addCat} className="flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="नवीन प्रकाराचे नाव (मराठीत)" className="flex-1 px-4 py-2.5 rounded-xl bg-white border border-sage text-sm" />
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-forest text-white text-sm font-semibold">जोडा</button>
      </form>
      <div className="bg-white rounded-2xl border border-sage divide-y divide-sage/60">
        {cats.map((c) => (
          <div key={c.id} className="p-3.5 flex items-center justify-between text-sm">
            <span className="font-medium">{c.name_mr}</span>
            <button type="button" onClick={() => removeCat(c.id)} className="text-red-700 hover:underline">काढा</button>
          </div>
        ))}
      </div>
    </div>
  );
}
