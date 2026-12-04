-- हिरवाई (Hirvai) — Complete Supabase PostgreSQL Schema & Row Level Security
-- Run this file once in the Supabase SQL Editor.

create extension if not exists "pgcrypto";

-- 1. Admin Users Table (maps auth.users to authorized administrators)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- 2. Business Settings (single editable configuration row)
create table if not exists public.business_settings (
  id integer primary key default 1 check (id = 1),
  business_name text not null default 'हिरवाई',
  tagline text not null default 'घराघरात निसर्ग, प्रत्येक अंगणात हिरवाई.',
  logo_url text,
  hero_image_url text default '/images/demo/hero_nursery.jpg',
  whatsapp_number text not null default '919373567752',
  contact_phone text not null default '+91 93735 67752',
  service_area text not null default 'पुणे व आसपासचा १० किमी परिसर',
  pickup_available boolean not null default true,
  delivery_available boolean not null default true,
  delivery_info text not null default 'स्थानिक परिसरात घरपोच डिलिव्हरी किंवा नर्सरीतून थेट झाड घेण्याची सुविधा उपलब्ध आहे.',
  delivery_fee text not null default 'अंतरानुसार ₹30 ते ₹80 (₹500 वरील खरेदीवर मोफत)',
  working_hours text not null default 'दररोज सकाळी ८:०० ते संध्याकाळी ७:००',
  about_text text not null default 'हिरवाई ही घरगुती व स्थानिक रोपवाटिका आहे. आम्ही स्वतः प्रेमाने आणि नैसर्गिक पद्धतीने वाढवलेली निरोगी झाडे थेट आपल्या परिसरातील ग्राहकांपर्यंत पोहोचवतो.',
  show_home_address boolean not null default false,
  home_address text default '',
  privacy_policy text not null default 'आम्ही तुमची कोणतीही वैयक्तिक माहिती तृतीय पक्षाला देत नाही. व्हॉट्सअॅपद्वारे केलेली चौकशी केवळ झाडांची उपलब्धता व डिलिव्हरी कळवण्यासाठी वापरली जाते.',
  purchase_info text not null default 'ऑनलाइन पेमेंटची आवश्यकता नाही. आवडलेले झाड निवडा, संख्या ठरवा आणि थेट व्हॉट्सअॅपवर संदेश पाठवा. उपलब्धता व अंतिम किंमत कळवल्यानंतर तुम्ही झाड मिळवू शकता.',
  updated_at timestamptz not null default now()
);

-- 3. Plant Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name_mr text not null unique,
  slug text not null unique,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Plants Catalog
create table if not exists public.plants (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  slug text not null unique,
  name_mr text not null,
  search_aliases text default '',
  category_id uuid references public.categories(id) on delete set null,
  short_desc text not null,
  full_desc text not null,
  benefits text[] not null default '{}',
  original_price integer not null check (original_price >= 0),
  sale_price integer not null check (sale_price >= 0),
  stock_qty integer not null default 0 check (stock_qty >= 0),
  current_height text default '',
  mature_height text default '',
  pot_size text default '',
  with_pot boolean not null default true,
  environment text not null default 'both' check (environment in ('indoor', 'outdoor', 'both')),
  sunlight text default '',
  watering text default '',
  soil_type text default '',
  fertilizer text default '',
  climate text default '',
  care_level text not null default 'सोपी' check (care_level in ('सोपी', 'मध्यम', 'विशेष काळजी')),
  pet_safety text default '',
  extra_notes text default '',
  is_popular boolean not null default false,
  is_new boolean not null default false,
  is_special_offer boolean not null default false,
  is_home_pick boolean not null default false,
  is_featured_pick boolean not null default false,
  status text not null default 'published' check (status in ('published', 'draft')),
  is_demo boolean not null default false,
  related_plant_ids uuid[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_plants_category on public.plants(category_id);
create index if not exists idx_plants_status on public.plants(status);
create index if not exists idx_plants_slug on public.plants(slug);

-- 5. Plant Images (4+ photos per plant with Marathi captions & type)
create table if not exists public.plant_images (
  id uuid primary key default gen_random_uuid(),
  plant_id uuid not null references public.plants(id) on delete cascade,
  image_url text not null,
  caption_mr text default '',
  photo_type text not null default 'actual' check (photo_type in ('actual', 'closeup', 'environment', 'mature', 'pot', 'imperfection')),
  is_primary boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_plant_images_plant on public.plant_images(plant_id);

-- 6. WhatsApp Purchase Enquiries (distinct from confirmed orders)
create table if not exists public.purchase_enquiries (
  id uuid primary key default gen_random_uuid(),
  plant_id uuid references public.plants(id) on delete set null,
  plant_code text not null,
  plant_name_mr text not null,
  unit_price integer not null,
  quantity integer not null check (quantity > 0),
  estimated_total integer not null,
  created_at timestamptz not null default now()
);

-- 7. Manually Confirmed Orders (created/managed by Admin after WhatsApp chat)
create table if not exists public.confirmed_orders (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid references public.purchase_enquiries(id) on delete set null,
  plant_id uuid references public.plants(id) on delete set null,
  plant_name_mr text not null,
  customer_name text not null,
  customer_phone text default '',
  quantity integer not null check (quantity > 0),
  final_amount integer not null check (final_amount >= 0),
  status text not null default 'नवीन चौकशी' check (
    status in ('नवीन चौकशी', 'ग्राहकासोबत संपर्क झाला', 'खरेदी निश्चित झाली', 'झाड देण्यात आले', 'रद्द झाले')
  ),
  stock_deducted boolean not null default false,
  notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Product Analytics (Views & WhatsApp Clicks)
create table if not exists public.product_analytics (
  id uuid primary key default gen_random_uuid(),
  plant_id uuid references public.plants(id) on delete cascade,
  event_type text not null check (event_type in ('view', 'whatsapp_click')),
  created_at timestamptz not null default now()
);

create index if not exists idx_analytics_plant on public.product_analytics(plant_id);
create index if not exists idx_analytics_event on public.product_analytics(event_type);

-- Updated_at trigger
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_plants_updated on public.plants;
create trigger trg_plants_updated before update on public.plants
for each row execute function public.touch_updated_at();

drop trigger if exists trg_settings_updated on public.business_settings;
create trigger trg_settings_updated before update on public.business_settings
for each row execute function public.touch_updated_at();

drop trigger if exists trg_orders_updated on public.confirmed_orders;
create trigger trg_orders_updated before update on public.confirmed_orders
for each row execute function public.touch_updated_at();

-- Enable Row Level Security on ALL tables
alter table public.admin_users enable row level security;
alter table public.business_settings enable row level security;
alter table public.categories enable row level security;
alter table public.plants enable row level security;
alter table public.plant_images enable row level security;
alter table public.purchase_enquiries enable row level security;
alter table public.confirmed_orders enable row level security;
alter table public.product_analytics enable row level security;

-- RLS Policies
create policy "Admins can view own admin record" on public.admin_users
  for select using (auth.uid() = user_id);

create policy "Public can read business settings" on public.business_settings
  for select using (true);
create policy "Admins can update business settings" on public.business_settings
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can read active categories" on public.categories
  for select using (is_active = true or public.is_admin());
create policy "Admins can manage categories" on public.categories
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can read published plants" on public.plants
  for select using (status = 'published' or public.is_admin());
create policy "Admins can manage plants" on public.plants
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can read images of published plants" on public.plant_images
  for select using (
    exists (
      select 1 from public.plants p
      where p.id = plant_id and (p.status = 'published' or public.is_admin())
    )
  );
create policy "Admins can manage plant images" on public.plant_images
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can log WhatsApp enquiries" on public.purchase_enquiries
  for insert with check (quantity > 0 and estimated_total >= 0);
create policy "Admins can view and manage enquiries" on public.purchase_enquiries
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage confirmed orders" on public.confirmed_orders
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can log analytics events" on public.product_analytics
  for insert with check (event_type in ('view', 'whatsapp_click'));
create policy "Admins can view analytics" on public.product_analytics
  for select using (public.is_admin());

-- Storage Bucket for persistent plant photos
insert into storage.buckets (id, name, public)
values ('plant-images', 'plant-images', true)
on conflict (id) do nothing;

create policy "Public can view plant images" on storage.objects
  for select using (bucket_id = 'plant-images');

create policy "Admins can upload plant images" on storage.objects
  for insert with check (bucket_id = 'plant-images' and public.is_admin());

create policy "Admins can update plant images" on storage.objects
  for update using (bucket_id = 'plant-images' and public.is_admin());

create policy "Admins can delete plant images" on storage.objects
  for delete using (bucket_id = 'plant-images' and public.is_admin());
