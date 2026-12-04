import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { plant_id, plant_code, plant_name_mr, unit_price, quantity, estimated_total } = body;
    if (!plant_code || !plant_name_mr || !quantity || quantity < 1) {
      return NextResponse.json({ error: "अवैध चौकशी माहिती" }, { status: 400 });
    }
    const supabase = await createClient();
    await supabase.from("purchase_enquiries").insert({
      plant_id,
      plant_code,
      plant_name_mr,
      unit_price,
      quantity,
      estimated_total,
    });
    if (plant_id) {
      await supabase.from("product_analytics").insert({
        plant_id,
        event_type: "whatsapp_click",
      });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "चौकशी नोंदवताना त्रुटी आली" }, { status: 500 });
  }
}
