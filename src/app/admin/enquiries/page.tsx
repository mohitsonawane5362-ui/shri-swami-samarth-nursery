"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatINR } from "@/lib/marathi";
import type { ConfirmedOrder, OrderStatus, PurchaseEnquiry } from "@/types/database";

const STATUSES: OrderStatus[] = [
  "नवीन चौकशी",
  "ग्राहकासोबत संपर्क झाला",
  "खरेदी निश्चित झाली",
  "झाड देण्यात आले",
  "रद्द झाले",
];

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<PurchaseEnquiry[]>([]);
  const [orders, setOrders] = useState<ConfirmedOrder[]>([]);

  const load = async () => {
    const supabase = createClient();
    const [{ data: eq }, { data: ord }] = await Promise.all([
      supabase.from("purchase_enquiries").select("*").order("created_at", { ascending: false }).limit(50),
      supabase.from("confirmed_orders").select("*").order("created_at", { ascending: false }).limit(50),
    ]);
    setEnquiries((eq || []) as PurchaseEnquiry[]);
    setOrders((ord || []) as ConfirmedOrder[]);
  };

  useEffect(() => { load(); }, []);

  const convertToOrder = async (eq: PurchaseEnquiry) => {
    const customer_name = prompt("ग्राहकाचे नाव प्रविष्ट करा:") || "स्थानिक ग्राहक";
    await createClient().from("confirmed_orders").insert({
      enquiry_id: eq.id,
      plant_id: eq.plant_id,
      plant_name_mr: eq.plant_name_mr,
      customer_name,
      quantity: eq.quantity,
      final_amount: eq.estimated_total,
      status: "ग्राहकासोबत संपर्क झाला",
    });
    load();
  };

  const updateOrderStatus = async (id: string, status: OrderStatus) => {
    await createClient().from("confirmed_orders").update({ status }).eq("id", id);
    load();
  };

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold text-forest">व्हॉट्सअॅप खरेदी चौकशी (क्लिक नोंदी)</h1>
        <p className="text-xs text-ink/65">टीप: या केवळ व्हॉट्सअॅप बटणावरील क्लिक नोंदी आहेत, निश्चित ऑर्डर नाहीत.</p>
        <div className="bg-white rounded-2xl border border-sage divide-y divide-sage/60">
          {enquiries.map((eq) => (
            <div key={eq.id} className="p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
              <div>
                <p className="font-semibold">{eq.plant_name_mr} ({eq.plant_code})</p>
                <p className="text-xs text-ink/65">संख्या: {eq.quantity} • अंदाजित: {formatINR(eq.estimated_total)}</p>
              </div>
              <button type="button" onClick={() => convertToOrder(eq)} className="px-3.5 py-1.5 rounded-xl bg-forest text-white text-xs font-semibold">
                ऑर्डरमध्ये रूपांतरित करा
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-forest">निश्चित केलेल्या ऑर्डर्स</h2>
        <div className="bg-white rounded-2xl border border-sage divide-y divide-sage/60">
          {orders.map((ord) => (
            <div key={ord.id} className="p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
              <div>
                <p className="font-semibold">{ord.customer_name} — {ord.plant_name_mr}</p>
                <p className="text-xs text-ink/65">संख्या: {ord.quantity} • रक्कम: {formatINR(ord.final_amount)}</p>
              </div>
              <select
                value={ord.status}
                onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                className="px-3 py-1.5 rounded-xl border border-sage text-xs bg-white"
              >
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
