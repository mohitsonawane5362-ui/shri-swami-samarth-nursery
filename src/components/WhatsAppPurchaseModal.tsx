"use client";

import { MessageCircle, X } from "lucide-react";
import { buildWhatsAppPurchaseUrl, formatINR, getPrimaryImage } from "@/lib/marathi";
import type { BusinessSettings, Plant } from "@/types/database";

export function WhatsAppPurchaseModal({
  open,
  onClose,
  plant,
  quantity,
  settings,
}: {
  open: boolean;
  onClose: () => void;
  plant: Plant;
  quantity: number;
  settings: BusinessSettings;
}) {
  if (!open) return null;

  const estimatedTotal = plant.sale_price * quantity;
  const siteUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `${process.env.NEXT_PUBLIC_SITE_URL || ""}/plants/${plant.slug}`;

  const waUrl = buildWhatsAppPurchaseUrl({
    whatsappNumber: settings.whatsapp_number,
    businessName: settings.business_name,
    plantName: plant.name_mr,
    plantCode: plant.code,
    unitPrice: plant.sale_price,
    quantity,
    productUrl: siteUrl,
  });

  const handleOpenWhatsApp = async () => {
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plant_id: plant.id,
          plant_code: plant.code,
          plant_name_mr: plant.name_mr,
          unit_price: plant.sale_price,
          quantity,
          estimated_total: estimatedTotal,
        }),
      });
    } catch {
      // Do not block customer from opening WhatsApp
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-xl border border-sage relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="बंद करा"
          className="absolute top-4 right-4 p-1.5 rounded-xl text-ink/60 hover:bg-sage/60"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-lg font-bold text-forest mb-4">व्हॉट्सअॅपद्वारे खरेदी चौकशी</h2>

        <div className="flex gap-3.5 bg-cream p-3.5 rounded-xl border border-sage mb-4">
          <img
            src={getPrimaryImage(plant)}
            alt={plant.name_mr}
            className="w-20 h-20 rounded-xl object-cover shrink-0"
          />
          <div className="text-sm space-y-1">
            <p className="font-bold text-ink">{plant.name_mr}</p>
            <p className="text-ink/70">एका झाडाची किंमत: {formatINR(plant.sale_price)}</p>
            <p className="text-ink/70">निवडलेली संख्या: {quantity}</p>
            <p className="font-bold text-forest">
              अंदाजित एकूण रक्कम: {formatINR(estimatedTotal)}
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-ink/80 leading-relaxed bg-sage/40 p-3.5 rounded-xl mb-4">
          हे झाड खरेदी करण्यासाठी आमच्याशी व्हॉट्सअॅपवर संपर्क साधा. उपलब्धता, झाडाची अंतिम किंमत आणि झाड मिळण्याची व्यवस्था आम्ही तुम्हाला कळवू.
        </p>

        <p className="text-xs text-ink/65 mb-4">
          व्हॉट्सअॅप क्रमांक: <span className="font-semibold text-ink">{settings.contact_phone}</span>
        </p>

        <button
          type="button"
          onClick={handleOpenWhatsApp}
          className="w-full py-3.5 px-4 rounded-xl bg-forest text-white font-semibold flex items-center justify-center gap-2 hover:bg-forest/90 transition"
        >
          <MessageCircle className="w-5 h-5" />
          <span>व्हॉट्सअॅपवर संदेश पाठवा</span>
        </button>

        <p className="text-[11px] text-ink/55 text-center mt-2.5">
          व्हॉट्सअॅप उघडल्यावर कृपया &ldquo;Send&rdquo; बटणावर क्लिक करून संदेश पाठवा.
        </p>
      </div>
    </div>
  );
}
