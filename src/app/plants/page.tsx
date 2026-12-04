import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { PlantCard } from "@/components/PlantCard";
import { getBusinessSettings, getCategories, getPublishedPlants } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function PlantsCatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; env?: string; sort?: string }>;
}) {
  const sp = await searchParams;
  const [settings, categories, allPlants] = await Promise.all([
    getBusinessSettings(),
    getCategories(),
    getPublishedPlants(),
  ]);

  const q = (sp.q || "").trim().toLowerCase();
  let filtered = allPlants.filter((p) => {
    if (sp.category && p.category?.slug !== sp.category) return false;
    if (sp.env && p.environment !== sp.env && p.environment !== "both") return false;
    if (q) {
      const hay = `${p.name_mr} ${p.search_aliases} ${p.short_desc} ${p.category?.name_mr || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sp.sort === "price_asc") filtered = [...filtered].sort((a, b) => a.sale_price - b.sale_price);
  if (sp.sort === "price_desc") filtered = [...filtered].sort((a, b) => b.sale_price - a.sale_price);
  if (sp.sort === "popular") filtered = [...filtered].sort((a, b) => Number(b.is_popular) - Number(a.is_popular));

  return (
    <>
      <Header settings={settings} />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 space-y-6">
        <h1 className="text-2xl font-bold text-forest">सर्व झाडे</h1>

        <form method="get" className="bg-white p-4 rounded-2xl border border-sage grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="search"
            name="q"
            defaultValue={sp.q || ""}
            placeholder="तुमच्या आवडीचे झाड शोधा..."
            className="px-4 py-2.5 rounded-xl border border-sage text-sm"
          />
          <select name="category" defaultValue={sp.category || ""} className="px-3 py-2.5 rounded-xl border border-sage text-sm bg-white">
            <option value="">सर्व प्रकार</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>{c.name_mr}</option>
            ))}
          </select>
          <select name="sort" defaultValue={sp.sort || ""} className="px-3 py-2.5 rounded-xl border border-sage text-sm bg-white">
            <option value="">नवीन आलेली झाडे</option>
            <option value="price_asc">कमी ते जास्त किंमत</option>
            <option value="price_desc">जास्त ते कमी किंमत</option>
            <option value="popular">लोकप्रिय झाडे</option>
          </select>
          <button type="submit" className="px-4 py-2.5 rounded-xl bg-forest text-white font-semibold text-sm">
            लागू करा
          </button>
        </form>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-sage p-10 text-center space-y-2">
            <p className="text-lg font-bold text-forest">तुमच्या शोधानुसार कोणतेही झाड सापडले नाही.</p>
            <p className="text-sm text-ink/70">कृपया वेगळे नाव किंवा प्रकार निवडून पुन्हा प्रयत्न करा.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filtered.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        )}
      </main>
      <Footer settings={settings} />
      <MobileBottomNav />
    </>
  );
}
