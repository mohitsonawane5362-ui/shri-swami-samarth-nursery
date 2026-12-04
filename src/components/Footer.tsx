import Link from "next/link";
import { MessageCircle, Phone, MapPin, Sprout } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "@/lib/marathi";
import type { BusinessSettings } from "@/types/database";

export function Footer({ settings }: { settings: BusinessSettings }) {
  const waUrl = buildGeneralWhatsAppUrl(settings.whatsapp_number, settings.business_name);
  const fulfillment = [
    settings.pickup_available ? "थेट नर्सरीतून पिकअप" : null,
    settings.delivery_available ? "स्थानिक घरपोच डिलिव्हरी" : null,
  ]
    .filter(Boolean)
    .join(" आणि ");

  return (
    <footer className="bg-forest text-white mt-16 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
              <Sprout className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold">{settings.business_name}</span>
          </div>
          <p className="text-sm text-white/80 leading-relaxed">{settings.about_text}</p>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-3">संपर्क माहिती</h3>
          <ul className="space-y-2.5 text-sm text-white/85">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0" />
              <span>{settings.contact_phone}</span>
            </li>
            <li>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:underline"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>व्हॉट्सअॅप संपर्क</span>
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              <span>सेवा परिसर: {settings.service_area}</span>
            </li>
            {settings.show_home_address && settings.home_address && (
              <li className="text-xs text-white/75">पत्ता: {settings.home_address}</li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-3">झाडे मिळण्याची व्यवस्था</h3>
          <p className="text-sm text-white/85 mb-2">{fulfillment || settings.delivery_info}</p>
          <p className="text-xs text-white/75 leading-relaxed">{settings.delivery_info}</p>
          <p className="text-xs text-white/75 mt-2">वेळ: {settings.working_hours}</p>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-3">महत्त्वाची माहिती</h3>
          <ul className="space-y-2 text-sm text-white/85">
            <li><Link href="/about" className="hover:underline">आमच्याबद्दल</Link></li>
            <li><Link href="/contact" className="hover:underline">खरेदीसंबंधी माहिती</Link></li>
            <li><Link href="/about#privacy" className="hover:underline">गोपनीयता धोरण</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-white/80">
          <p className="font-medium">प्रेमाने वाढवलेली झाडे, तुमच्या घरासाठी.</p>
          <p className="text-xs">© {new Date().getFullYear()} {settings.business_name}</p>
        </div>
      </div>
    </footer>
  );
}
