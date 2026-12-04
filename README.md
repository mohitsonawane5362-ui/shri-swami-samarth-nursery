# हिरवाई (Hirvai) — Marathi Local Plant Nursery E-commerce Website

Production-ready, Marathi-only local plant nursery web application built with **Next.js (App Router) + TypeScript + Tailwind CSS + Supabase (PostgreSQL, Auth, Storage)**.

## 1. Free-Tier Architecture & Limits
- **Vercel (Hobby Free Tier)**: Free HTTPS public URL, custom domain support, automatic deploys from GitHub.
- **Supabase (Free Tier)**: 500 MB PostgreSQL database, 1 GB file storage for plant photographs, 50,000 Monthly Active Users (note: free-tier projects pause after 7 days of inactivity unless upgraded or pinged).
- **WhatsApp Click-to-Chat (`wa.me`)**: 100% free, zero paid WhatsApp Business API or payment gateway fees.

## 2. Database & Storage Setup (Supabase)
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/schema.sql` (creates all 8 tables, indexes, triggers, strict Row Level Security policies, and the `plant-images` storage bucket).
3. Run `supabase/seed.sql` to load default business settings, all 9+ Marathi categories, and 6 clearly marked demonstration plants (`is_demo = true`).
4. In **Authentication -> Users**, create your Administrator email + password account, copy the User UUID, and run:
   ```sql
   insert into public.admin_users (user_id, full_name) values ('YOUR_ADMIN_UUID', 'नर्सरी मालक');
   ```

## 3. Local Development
```bash
cp .env.example .env.local
# Fill NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and NEXT_PUBLIC_SITE_URL
npm install
npm run dev
```
- Customer Website: `http://localhost:3000`
- Admin Login (hidden from customer navigation): `http://localhost:3000/admin/login`

## 4. Public Deployment (Vercel)
1. Push this folder to a GitHub repository.
2. Import the repository in [vercel.com](https://vercel.com).
3. Add the 3 environment variables from `.env.example`.
4. Click **Deploy** to get your shareable public URL.

## 5. End-to-End Verification Checklist
1. Log in at `/admin/login` on mobile or desktop.
2. Update your real WhatsApp number (`91XXXXXXXXXX`) and service area under **वेबसाइट सेटिंग्ज**.
3. Add a new plant under **नवीन झाड जोडा** with 4+ photos and Marathi captions.
4. Open the public URL on another device, view the plant, select quantity, click **खरेदी करा**, and verify the pre-filled Marathi WhatsApp message opens with the exact dynamic plant details and URL.
5. When ready to go live, click **सर्व नमुना झाडे काढा** under **सर्व झाडे** to remove all demonstration plants.
