import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/server";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(req: Request) {
  const { supabase, isAdmin } = await requireAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "प्रवेश नाकारला आहे." }, { status: 403 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ error: "कृपया फोटो निवडा." }, { status: 400 });
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json({ error: "फक्त JPG, PNG किंवा WEBP फोटो अपलोड करा." }, { status: 400 });
  }
  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json({ error: "फोटोचा आकार ५ MB पेक्षा कमी असावा." }, { status: 400 });
  }

  const ext = file.name.split(".").pop() || "jpg";
  const path = `plants/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const arrayBuffer = await file.arrayBuffer();

  const { error } = await supabase.storage
    .from("plant-images")
    .upload(path, arrayBuffer, { contentType: file.type, upsert: false });

  if (error) {
    return NextResponse.json({ error: "फोटो अपलोड करताना त्रुटी आली." }, { status: 500 });
  }

  const { data } = supabase.storage.from("plant-images").getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl });
}
