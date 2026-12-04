"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Category } from "@/types/database";

export default function AddPlantPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploadedUrls, setUploadedUrls] = useState<{ url: string; caption: string; type: string }[]>([]);

  const [form, setForm] = useState({
    name_mr: "",
    code: `PLANT-${Math.floor(100 + Math.random() * 900)}`,
    category_id: "",
    short_desc: "",
    full_desc: "",
    benefits: "",
    original_price: 200,
    sale_price: 160,
    stock_qty: 10,
    current_height: "",
    mature_height: "",
    pot_size: "",
    with_pot: true,
    environment: "both",
    sunlight: "",
    watering: "",
    soil_type: "",
    fertilizer: "",
    climate: "",
    care_level: "सोपी",
    pet_safety: "",
    extra_notes: "",
    is_popular: false,
    is_new: true,
    is_special_offer: false,
    status: "published",
  });

  useEffect(() => {
    createClient()
      .from("categories")
      .select("*")
      .order("sort_order")
      .then(({ data }) => setCategories((data || []) as Category[]));
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.url) {
        setUploadedUrls((prev) => [...prev, { url: data.url, caption: "", type: "actual" }]);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const supabase = createClient();
    const slug = `${form.code.toLowerCase()}-${Date.now().toString(36)}`;
    const { data: created, error: err } = await supabase
      .from("plants")
      .insert({
        ...form,
        slug,
        category_id: form.category_id || null,
        benefits: form.benefits
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      })
      .select("id")
      .single();

    if (err || !created) {
      setError("झाड जतन करताना त्रुटी आली. कृपया सर्व माहिती तपासा.");
      setSaving(false);
      return;
    }

    if (uploadedUrls.length > 0) {
      await supabase.from("plant_images").insert(
        uploadedUrls.map((img, i) => ({
          plant_id: created.id,
          image_url: img.url,
          caption_mr: img.caption,
          photo_type: img.type,
          is_primary: i === 0,
          sort_order: i + 1,
        }))
      );
    }

    router.push("/admin/plants");
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-forest">नवीन झाड जोडा</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 border border-sage space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">झाडाचे नाव *</label>
            <input required value={form.name_mr} onChange={(e) => setForm({ ...form, name_mr: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">झाडाचा स्वतंत्र क्रमांक *</label>
            <input required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">झाडाचा प्रकार</label>
            <select value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage text-sm bg-white">
              <option value="">प्रकार निवडा</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name_mr}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">उपलब्ध संख्या *</label>
            <input type="number" min={0} required value={form.stock_qty} onChange={(e) => setForm({ ...form, stock_qty: Number(e.target.value) })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">मूळ किंमत (₹) *</label>
            <input type="number" min={0} required value={form.original_price} onChange={(e) => setForm({ ...form, original_price: Number(e.target.value) })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">विक्री किंमत (₹) *</label>
            <input type="number" min={0} required value={form.sale_price} onChange={(e) => setForm({ ...form, sale_price: Number(e.target.value) })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage text-sm" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">थोडक्यात माहिती *</label>
          <input required value={form.short_desc} onChange={(e) => setForm({ ...form, short_desc: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">संपूर्ण वर्णन *</label>
          <textarea rows={3} required value={form.full_desc} onChange={(e) => setForm({ ...form, full_desc: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">झाडाचे फायदे (प्रत्येक ओळीत एक)</label>
          <textarea rows={3} value={form.benefits} onChange={(e) => setForm({ ...form, benefits: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">फोटो अपलोड करा (मुख्य व अतिरिक्त फोटो)</label>
          <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="text-sm" />
          <div className="flex gap-2 flex-wrap mt-2">
            {uploadedUrls.map((u, idx) => (
              <img key={idx} src={u.url} alt="" className="w-16 h-16 rounded-xl object-cover border border-sage" />
            ))}
          </div>
        </div>

        {error && <p className="text-sm text-red-700">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="px-6 py-3 rounded-xl bg-forest text-white font-semibold text-sm">
            {saving ? "जतन होत आहे..." : "वेबसाइटवर प्रकाशित करा"}
          </button>
        </div>
      </form>
    </div>
  );
}
