import { MessageCircle, Phone, Clock, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { getBusinessSettings } from "@/lib/data";
import { buildGeneralWhatsAppUrl } from "@/lib/marathi";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getBusinessSettings();
  const waUrl = buildGeneralWhatsAppUrl(settings.whatsapp_number, settings.business_name);

  return (
    <>
      <Header settings={settings} />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 space-y-6">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-sage space-y-5">
          <h1 className="text-2xl sm:text-3xl font-bold text-forest">आमच्याशी संपर्क साधा</h1>
          <p className="text-sm sm:text-base text-ink/80 leading-relaxed">{settings.purchase_info}</p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-cream border border-sage space-y-1">
              <div className="flex items-center gap-2 font-bold text-forest"><Phone className="w-4 h-4" /> संपर्क क्रमांक</div>
              <p className="text-sm">{settings.contact_phone}</p>
            </div>
            <div className="p-4 rounded-xl bg-cream border border-sage space-y-1">
              <div className="flex items-center gap-2 font-bold text-forest"><Clock className="w-4 h-4" /> कामकाजाची वेळ</div>
              <p className="text-sm">{settings.working_hours}</p>
            </div>
            <div className="p-4 rounded-xl bg-cream border border-sage space-y-1 sm:col-span-2">
              <div className="flex items-center gap-2 font-bold text-forest"><MapPin className="w-4 h-4" /> सेवा परिसर व डिलिव्हरी</div>
              <p className="text-sm">{settings.service_area} — {settings.delivery_info}</p>
              <p className="text-xs text-ink/70">डिलिव्हरी शुल्क: {settings.delivery_fee}</p>
            </div>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-forest text-white font-semibold hover:bg-forest/90 transition"
          >
            <MessageCircle className="w-5 h-5" />
            <span>व्हॉट्सअॅपवर संदेश पाठवा</span>
          </a>
        </div>
      </main>
      <Footer settings={settings} />
      <MobileBottomNav />
    </>
  );
}
