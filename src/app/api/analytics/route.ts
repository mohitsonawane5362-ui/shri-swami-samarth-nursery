import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { plant_id, event_type } = await req.json();
    if (!plant_id || !["view", "whatsapp_click"].includes(event_type)) {
      return NextResponse.json({ error: "अवैध विनंती" }, { status: 400 });
    }
    const supabase = await createClient();
    await supabase.from("product_analytics").insert({ plant_id, event_type });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "त्रुटी आली" }, { status: 500 });
  }
}
