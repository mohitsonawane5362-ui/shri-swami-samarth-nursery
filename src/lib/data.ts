import { createClient } from "@/lib/supabase/server";
import type { BusinessSettings, Category, Plant } from "@/types/database";

export async function getBusinessSettings(): Promise<BusinessSettings> {
  const supabase = await createClient();
  const { data } = await supabase.from("business_settings").select("*").eq("id", 1).maybeSingle();
  return (
    data || {
      id: 1,
      business_name: "हिरवाई",
      tagline: "घराघरात निसर्ग, प्रत्येक अंगणात हिरवाई.",
      logo_url: null,
      hero_image_url: "/images/demo/hero_nursery.jpg",
      whatsapp_number: "919373567752",
      contact_phone: "+91 93735 67752",
      service_area: "पुणे व आसपासचा १० किमी परिसर",
      pickup_available: true,
      delivery_available: true,
      delivery_info: "स्थानिक परिसरात घरपोच डिलिव्हरी किंवा नर्सरीतून थेट झाड घेण्याची सुविधा उपलब्ध आहे.",
      delivery_fee: "अंतरानुसार ₹30 ते ₹80",
      working_hours: "दररोज सकाळी ८:०० ते संध्याकाळी ७:००",
      about_text: "हिरवाई ही घरगुती व स्थानिक रोपवाटिका आहे.",
      show_home_address: false,
      home_address: "",
      privacy_policy: "",
      purchase_info: "",
    }
  );
}

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  return (data || []) as Category[];
}

export async function getPublishedPlants(): Promise<Plant[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("plants")
    .select("*, category:categories(*), images:plant_images(*)")
    .eq("status", "published")
    .order("created_at", { ascending: false });
  return (data || []) as Plant[];
}
