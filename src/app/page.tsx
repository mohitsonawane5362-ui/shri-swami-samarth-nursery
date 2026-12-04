import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { PlantCard } from "@/components/PlantCard";
import { getBusinessSettings, getCategories, getPublishedPlants } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, categories, plants] = await Promise.all([
    getBusinessSettings(),
    getCategories(),
    getPublishedPlants(),
  ]);

  const sections = [
    { title: "लोकप्रिय झाडे", items: plants.filter((p) => p.is_popular) },
    { title: "नवीन आलेली झाडे", items: plants.filter((p) => p.is_new) },
    { title: "खास सवलतीतील झाडे", items: plants.filter((p) => p.is_special_offer) },
    { title: "घरासाठी सुंदर झाडे", items: plants.filter((p) => p.is_home_pick) },
    { title: "तुमच्यासाठी खास निवड", items: plants.filter((p) => p.is_featured_pick) },
  ].filter((s) => s.items.length > 0);

  return (
    <>
      <Header settings={settings} />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 pt-5 space-y-10">
        {/* Search Bar */}
        <form action="/plants" method="get" className="max-w-2xl mx-auto">
          <input
            type="search"
            name="q"
            placeholder="तुमच्या आवडीचे झाड शोधा..."
            className="w-full px-5 py-3.5 rounded-2xl bg-white border border-sage shadow-sm text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-forest/30"
          />
        </form>

        {/* Horizontally Scrollable Categories */}
        <section id="categories" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-forest">झाडांचे प्रकार</h2>
            <Link href="/plants" className="text-xs font-semibold text-leaf hover:underline">
              सर्व पाहा
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            <Link
              href="/plants"
              className="shrink-0 w-28 bg-forest text-white rounded-2xl p-3 flex flex-col items-center text-center gap-2"
            >
              <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center text-lg">
                🌿
              </div>
              <span className="text-xs font-semibold leading-tight">सर्व झाडे</span>
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/plants?category=${cat.slug}`}
                className="shrink-0 w-28 bg-white border border-sage rounded-2xl p-3 flex flex-col items-center text-center gap-2 hover:border-forest transition"
              >
                <img
                  src={cat.image_url || "/images/demo/money_plant.jpg"}
                  alt={cat.name_mr}
                  className="w-12 h-12 rounded-full object-cover border border-sage"
                />
                <span className="text-xs font-medium text-ink leading-tight line-clamp-2">
                  {cat.name_mr}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Hero Banner */}
        <section className="relative rounded-2xl overflow-hidden border border-sage shadow-sm min-h-[300px] sm:min-h-[380px] flex items-end sm:items-center">
          <img
            src={settings.hero_image_url || "/images/demo/hero_nursery.jpg"}
            alt={settings.business_name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/90 via-forest/65 to-transparent" />
          <div className="relative z-10 max-w-xl p-6 sm:p-10 text-white space-y-4">
            <h1 className="text-2xl sm:text-4xl font-bold leading-snug">
              तुमच्या घराला द्या निसर्गाची सुंदर साथ!
            </h1>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              आपल्या परिसरात उपलब्ध असलेली सुंदर, निरोगी आणि विविध प्रकारची झाडे आता सहज खरेदी करा.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/plants"
                className="px-6 py-3 rounded-xl bg-white text-forest font-bold text-sm hover:bg-cream transition"
              >
                झाडे पाहा
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl bg-white/15 backdrop-blur border border-white/40 text-white font-semibold text-sm hover:bg-white/25 transition"
              >
                आमच्याशी संपर्क साधा
              </Link>
            </div>
          </div>
        </section>

        {/* Dynamic Homepage Product Sections */}
        {sections.map((sec) => (
          <section key={sec.title} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-forest">{sec.title}</h2>
              <Link href="/plants" className="text-xs font-semibold text-leaf hover:underline">
                अधिक पाहा →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {sec.items.slice(0, 8).map((plant) => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          </section>
        ))}
      </main>
      <Footer settings={settings} />
      <MobileBottomNav />
    </>
  );
}
