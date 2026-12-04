import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { PlantDetailClient } from "@/components/PlantDetailClient";
import { PlantCard } from "@/components/PlantCard";
import { createClient } from "@/lib/supabase/server";
import { getBusinessSettings, getPublishedPlants } from "@/lib/data";
import { formatINR, getPrimaryImage } from "@/lib/marathi";
import type { Plant } from "@/types/database";

export const dynamic = "force-dynamic";

async function getPlantBySlug(slug: string): Promise<Plant | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("plants")
    .select("*, category:categories(*), images:plant_images(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  return data as Plant | null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plant = await getPlantBySlug(slug);
  if (!plant) return { title: "झाड सापडले नाही — हिरवाई" };
  const img = getPrimaryImage(plant);
  return {
    title: `${plant.name_mr} (${formatINR(plant.sale_price)}) — हिरवाई`,
    description: plant.short_desc,
    openGraph: {
      title: `${plant.name_mr} — ${formatINR(plant.sale_price)}`,
      description: plant.short_desc,
      images: [{ url: img }],
    },
  };
}

export default async function PlantDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [plant, settings, allPlants] = await Promise.all([
    getPlantBySlug(slug),
    getBusinessSettings(),
    getPublishedPlants(),
  ]);

  if (!plant) notFound();

  const related = allPlants
    .filter((p) => p.id !== plant.id)
    .sort((a, b) => {
      const score = (x: Plant) =>
        (x.category_id === plant.category_id ? 3 : 0) +
        (x.environment === plant.environment ? 2 : 0) +
        (Math.abs(x.sale_price - plant.sale_price) <= 80 ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, 4);

  return (
    <>
      <Header settings={settings} />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 pb-24">
        <PlantDetailClient plant={plant} settings={settings} />

        {related.length > 0 && (
          <section className="mt-12 space-y-4">
            <h2 className="text-xl font-bold text-forest">तुम्हाला ही झाडेही आवडू शकतात</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
              {related.map((p) => (
                <PlantCard key={p.id} plant={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer settings={settings} />
      <MobileBottomNav />
    </>
  );
}
