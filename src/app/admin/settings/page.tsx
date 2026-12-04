"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { BusinessSettings } from "@/types/database";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    createClient().from("business_settings").select("*").eq("id", 1).single().then(({ data }) => {
      if (data) setSettings(data as BusinessSettings);
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await createClient().from("business_settings").update(settings).eq("id", 1);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!settings) return <p className="text-sm">सेटिंग्ज लोड होत आहेत...</p>;

  return (
    <div className="space-y-5 max-w-2xl">
      <h1 className="text-2xl font-bold text-forest">वेबसाइट सेटिंग्ज</h1>
      <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 border border-sage space-y-4 text-sm">
        <div>
          <label className="block font-medium mb-1">व्यवसायाचे नाव</label>
          <input value={settings.business_name} onChange={(e) => setSettings({ ...settings, business_name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage" />
        </div>
        <div>
          <label className="block font-medium mb-1">टॅगलाइन</label>
          <input value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage" />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">व्हॉट्सअॅप क्रमांक (91 सह)</label>
            <input value={settings.whatsapp_number} onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage" />
          </div>
          <div>
            <label className="block font-medium mb-1">संपर्क क्रमांक</label>
            <input value={settings.contact_phone} onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage" />
          </div>
        </div>
        <div>
          <label className="block font-medium mb-1">व्यवसायाचा परिसर</label>
          <input value={settings.service_area} onChange={(e) => setSettings({ ...settings, service_area: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage" />
        </div>
        <div>
          <label className="block font-medium mb-1">स्थानिक डिलिव्हरीची माहिती</label>
          <textarea rows={2} value={settings.delivery_info} onChange={(e) => setSettings({ ...settings, delivery_info: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-sage" />
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={settings.pickup_available} onChange={(e) => setSettings({ ...settings, pickup_available: e.target.checked })} />
            थेट पिकअप उपलब्ध
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={settings.delivery_available} onChange={(e) => setSettings({ ...settings, delivery_available: e.target.checked })} />
            स्थानिक डिलिव्हरी उपलब्ध
          </label>
        </div>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={settings.show_home_address} onChange={(e) => setSettings({ ...settings, show_home_address: e.target.checked })} />
          घरचा पत्ता वेबसाइटवर सार्वजनिक दाखवा
        </label>
        {saved && <p className="text-forest font-semibold">सेटिंग्ज यशस्वीरित्या जतन झाल्या!</p>}
        <button type="submit" className="px-6 py-3 rounded-xl bg-forest text-white font-semibold">बदल जतन करा</button>
      </form>
    </div>
  );
}
