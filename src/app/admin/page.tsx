import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const [{ data: plants }, { count: viewsCount }, { count: waClicksCount }, { data: soldOrders }] =
    await Promise.all([
      supabase.from("plants").select("id, code, name_mr, stock_qty, status"),
      supabase.from("product_analytics").select("*", { count: "exact", head: true }).eq("event_type", "view"),
      supabase.from("product_analytics").select("*", { count: "exact", head: true }).eq("event_type", "whatsapp_click"),
      supabase.from("confirmed_orders").select("plant_id, plant_name_mr, quantity, final_amount, status").in("status", ["खरेदी निश्चित झाली", "झाड देण्यात आले"]),
    ]);

  const list = plants || [];
  const sold = soldOrders || [];
  const total = list.length;
  const available = list.filter((p) => p.stock_qty > 0).length;
  const outOfStock = list.filter((p) => p.stock_qty === 0).length;
  const lowStock = list.filter((p) => p.stock_qty > 0 && p.stock_qty <= 5).length;
  const totalSoldQty = sold.reduce((acc, o) => acc + (o.quantity || 0), 0);
  const totalRevenue = sold.reduce((acc, o) => acc + (o.final_amount || 0), 0);

  const byPlant = new Map<string, { name: string; soldQty: number; revenue: number; stock: number | string }>();
  for (const o of sold) {
    const key = o.plant_id || o.plant_name_mr;
    const match = list.find((p) => p.id === o.plant_id);
    const cur = byPlant.get(key) || { name: o.plant_name_mr, soldQty: 0, revenue: 0, stock: match ? match.stock_qty : "—" };
    cur.soldQty += o.quantity || 0;
    cur.revenue += o.final_amount || 0;
    byPlant.set(key, cur);
  }
  const plantSalesRows = Array.from(byPlant.values()).sort((a, b) => b.soldQty - a.soldQty);

  const cards = [
    { label: "एकूण विकलेली झाडे (नग)", val: `${totalSoldQty} झाडे`, highlight: true },
    { label: "एकूण निश्चित विक्री", val: `₹${totalRevenue.toLocaleString("en-IN")}`, highlight: true },
    { label: "एकूण झाडे (प्रकार)", val: total },
    { label: "उपलब्ध झाडे", val: available },
    { label: "संपलेला साठा", val: outOfStock },
    { label: "कमी साठा असलेली झाडे", val: lowStock },
    { label: "एकूण प्रॉडक्ट व्ह्यूज", val: viewsCount || 0 },
    { label: "WhatsApp खरेदी क्लिक", val: waClicksCount || 0 },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-forest">डॅशबोर्ड सारांश व विक्री अहवाल</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className={`${c.highlight ? "bg-forest text-white" : "bg-white text-ink"} rounded-2xl p-5 border border-sage shadow-sm`}>
            <p className={`text-xs ${c.highlight ? "text-white/80" : "text-ink/65"}`}>{c.label}</p>
            <p className={`text-2xl sm:text-3xl font-bold mt-1.5 ${c.highlight ? "text-white" : "text-forest"}`}>{c.val}</p>
          </div>
        ))}
      </div>

      <section className="bg-white rounded-2xl border border-sage p-5 space-y-3">
        <h2 className="text-lg font-bold text-forest">कोणती झाडे किती गेली? (विक्री अहवाल)</h2>
        {plantSalesRows.length === 0 ? (
          <p className="text-sm text-ink/70">अद्याप कोणतीही निश्चित विक्री नोंदवलेली नाही.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-sage/50 text-forest">
                <tr>
                  <th className="p-3">झाडाचे नाव</th>
                  <th className="p-3">किती झाडे गेली</th>
                  <th className="p-3">एकूण रक्कम</th>
                  <th className="p-3">उरलेला साठा</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage/60">
                {plantSalesRows.map((r) => (
                  <tr key={r.name}>
                    <td className="p-3 font-medium">{r.name}</td>
                    <td className="p-3 font-bold text-forest">{r.soldQty} झाडे</td>
                    <td className="p-3">₹{r.revenue.toLocaleString("en-IN")}</td>
                    <td className="p-3">{r.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="bg-sage/50 border border-sage rounded-2xl p-4 text-sm text-ink/85">
        <strong>टीप:</strong> व्हॉट्सअॅप क्लिक म्हणजे ग्राहकाने खरेदी चौकशीसाठी बटण दाबल्याची नोंद आहे; ती निश्चित विक्री नाही.
      </div>
    </div>
  );
}
