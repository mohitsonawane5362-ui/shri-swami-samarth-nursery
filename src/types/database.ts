export type AvailabilityStatus = "उपलब्ध आहे" | "मर्यादित साठा" | "सध्या उपलब्ध नाही";

export type OrderStatus =
  | "नवीन चौकशी"
  | "ग्राहकासोबत संपर्क झाला"
  | "खरेदी निश्चित झाली"
  | "झाड देण्यात आले"
  | "रद्द झाले";

export interface BusinessSettings {
  id: number;
  business_name: string;
  tagline: string;
  logo_url: string | null;
  hero_image_url: string | null;
  whatsapp_number: string;
  contact_phone: string;
  service_area: string;
  pickup_available: boolean;
  delivery_available: boolean;
  delivery_info: string;
  delivery_fee: string;
  working_hours: string;
  about_text: string;
  show_home_address: boolean;
  home_address: string | null;
  privacy_policy: string;
  purchase_info: string;
}

export interface Category {
  id: string;
  name_mr: string;
  slug: string;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface PlantImage {
  id: string;
  plant_id: string;
  image_url: string;
  caption_mr: string;
  photo_type: "actual" | "closeup" | "environment" | "mature" | "pot" | "imperfection";
  is_primary: boolean;
  sort_order: number;
}

export interface Plant {
  id: string;
  code: string;
  slug: string;
  name_mr: string;
  search_aliases: string;
  category_id: string | null;
  category?: Category | null;
  short_desc: string;
  full_desc: string;
  benefits: string[];
  original_price: number;
  sale_price: number;
  stock_qty: number;
  current_height: string;
  mature_height: string;
  pot_size: string;
  with_pot: boolean;
  environment: "indoor" | "outdoor" | "both";
  sunlight: string;
  watering: string;
  soil_type: string;
  fertilizer: string;
  climate: string;
  care_level: "सोपी" | "मध्यम" | "विशेष काळजी";
  pet_safety: string;
  extra_notes: string;
  is_popular: boolean;
  is_new: boolean;
  is_special_offer: boolean;
  is_home_pick: boolean;
  is_featured_pick: boolean;
  status: "published" | "draft";
  is_demo: boolean;
  related_plant_ids: string[];
  images?: PlantImage[];
  created_at: string;
  updated_at: string;
}

export interface PurchaseEnquiry {
  id: string;
  plant_id: string | null;
  plant_code: string;
  plant_name_mr: string;
  unit_price: number;
  quantity: number;
  estimated_total: number;
  created_at: string;
}

export interface ConfirmedOrder {
  id: string;
  enquiry_id: string | null;
  plant_id: string | null;
  plant_name_mr: string;
  customer_name: string;
  customer_phone: string;
  quantity: number;
  final_amount: number;
  status: OrderStatus;
  stock_deducted: boolean;
  notes: string;
  created_at: string;
}
