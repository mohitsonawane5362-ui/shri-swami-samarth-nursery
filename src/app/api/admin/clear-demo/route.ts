import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/server";

export async function POST() {
  const { supabase, isAdmin } = await requireAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "प्रवेश नाकारला आहे." }, { status: 403 });
  }
  const { error } = await supabase.from("plants").delete().eq("is_demo", true);
  if (error) {
    return NextResponse.json({ error: "नमुना झाडे काढताना त्रुटी आली." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
