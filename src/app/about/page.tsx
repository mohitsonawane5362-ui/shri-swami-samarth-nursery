import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { getBusinessSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getBusinessSettings();
  return (
    <>
      <Header settings={settings} />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 space-y-6">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-sage space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-forest">आमच्याबद्दल — {settings.business_name}</h1>
          <p className="text-ink/85 leading-relaxed">{settings.about_text}</p>
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-cream p-4 rounded-xl border border-sage">
              <h2 className="font-bold text-forest mb-1">सेवा परिसर</h2>
              <p className="text-sm text-ink/80">{settings.service_area}</p>
            </div>
            <div className="bg-cream p-4 rounded-xl border border-sage">
              <h2 className="font-bold text-forest mb-1">कामकाजाची वेळ</h2>
              <p className="text-sm text-ink/80">{settings.working_hours}</p>
            </div>
          </div>
        </div>

        <div id="privacy" className="bg-white rounded-2xl p-6 sm:p-8 border border-sage space-y-3">
          <h2 className="text-xl font-bold text-forest">गोपनीयता धोरण</h2>
          <p className="text-sm text-ink/80 leading-relaxed">{settings.privacy_policy}</p>
        </div>
      </main>
      <Footer settings={settings} />
      <MobileBottomNav />
    </>
  );
}
