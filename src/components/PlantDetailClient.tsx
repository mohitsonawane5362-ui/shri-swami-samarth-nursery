"use client";

import { useState, useEffect } from "react";
import {
  CheckCircle2,
  Droplets,
  Home,
  MessageCircle,
  Minus,
  Plus,
  ShieldAlert,
  Sparkles,
  Sun,
  Thermometer,
  Trees,
} from "lucide-react";
import { PlantGallery } from "./PlantGallery";
import { WhatsAppPurchaseModal } from "./WhatsAppPurchaseModal";
import {
  formatINR,
  getAvailability,
  getDiscountPercent,
  getEnvironmentLabel,
} from "@/lib/marathi";
import type { BusinessSettings, Plant } from "@/types/database";

export function PlantDetailClient({
  plant,
  settings,
}: {
  plant: Plant;
  settings: BusinessSettings;
}) {
  const [qty, setQty] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plant_id: plant.id, event_type: "view" }),
    }).catch(() => {});
  }, [plant.id]);

  const avail = getAvailability(plant.stock_qty);
  const discount = getDiscountPercent(plant.original_price, plant.sale_price);
  const outOfStock = plant.stock_qty <= 0;
  const total = plant.sale_price * qty;

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6">
          <PlantGallery images={plant.images || []} plantName={plant.name_mr} />
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-2">
              {plant.category?.name_mr && (
                <span className="text-xs font-medium bg-sage text-forest px-3 py-1 rounded-full">
                  {plant.category.name_mr}
                </span>
              )}
              <span className="text-xs text-ink/55">क्रमांक: {plant.code}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-ink">{plant.name_mr}</h1>
            <p className="text-sm sm:text-base text-ink/75 mt-2">{plant.short_desc}</p>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-sage space-y-3">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-3xl font-bold text-forest">
                {formatINR(plant.sale_price)}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-base text-ink/45 line-through">
                    {formatINR(plant.original_price)}
                  </span>
                  <span className="text-xs font-bold bg-sage text-forest px-2.5 py-1 rounded-full">
                    {discount}% बचत
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-forest">{avail.label}</span>
              {!outOfStock && (
                <span className="text-ink/65">उपलब्ध साठा: {plant.stock_qty} झाडे</span>
              )}
            </div>

            <div className="pt-2 border-t border-sage/70 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-ink">संख्या:</span>
                <div className="inline-flex items-center border border-sage rounded-xl overflow-hidden bg-cream">
                  <button
                    type="button"
                    disabled={outOfStock || qty <= 1}
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-forest disabled:opacity-40"
                    aria-label="कमी करा"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-bold text-ink">{outOfStock ? 0 : qty}</span>
                  <button
                    type="button"
                    disabled={outOfStock || qty >= plant.stock_qty}
                    onClick={() => setQty((q) => Math.min(plant.stock_qty, q + 1))}
                    className="p-2.5 text-forest disabled:opacity-40"
                    aria-label="वाढवा"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <span className="block text-xs text-ink/60">अंदाजित एकूण</span>
                <span className="text-lg font-bold text-forest">
                  {formatINR(outOfStock ? 0 : total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={outOfStock}
              onClick={() => setModalOpen(true)}
              className="w-full py-3.5 px-5 rounded-xl bg-forest text-white font-semibold text-base flex items-center justify-center gap-2 hover:bg-forest/90 disabled:bg-ink/30 disabled:cursor-not-allowed transition"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{outOfStock ? "सध्या उपलब्ध नाही" : "खरेदी करा"}</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-sage">
            <h2 className="font-bold text-forest text-base mb-3">झाडाची माहिती</h2>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-ink/55 text-xs">सध्याची उंची</dt>
                <dd className="font-medium text-ink">{plant.current_height || "—"}</dd>
              </div>
              <div>
                <dt className="text-ink/55 text-xs">पूर्ण वाढीनंतरची अंदाजित उंची</dt>
                <dd className="font-medium text-ink">{plant.mature_height || "—"}</dd>
              </div>
              <div>
                <dt className="text-ink/55 text-xs">कुंडीचा आकार</dt>
                <dd className="font-medium text-ink">{plant.pot_size || "—"}</dd>
              </div>
              <div>
                <dt className="text-ink/55 text-xs">कुंडीसह / कुंडीशिवाय</dt>
                <dd className="font-medium text-ink">
                  {plant.with_pot ? "कुंडीसह उपलब्ध" : "कुंडीशिवाय (पॉलीबॅगमध्ये)"}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-ink/55 text-xs">झाडाचे संपूर्ण वर्णन</dt>
                <dd className="text-ink/85 mt-1 leading-relaxed">{plant.full_desc}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Benefits & Care Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
        {plant.benefits && plant.benefits.length > 0 && (
          <section className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-sage">
            <h2 className="text-lg font-bold text-forest mb-4">या झाडाचे फायदे</h2>
            <ul className="space-y-3">
              {plant.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-ink/85">
                  <CheckCircle2 className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-6 border border-sage">
          <h2 className="text-lg font-bold text-forest mb-4">झाडाची काळजी कशी घ्यावी?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
            {[
              { icon: Sun, label: "सूर्यप्रकाश", val: plant.sunlight },
              { icon: Droplets, label: "पाणी किती द्यावे", val: plant.watering },
              { icon: Trees, label: "योग्य माती", val: plant.soil_type },
              { icon: Sparkles, label: "खत", val: plant.fertilizer },
              { icon: Thermometer, label: "वाढीसाठी योग्य वातावरण", val: plant.climate },
              { icon: Home, label: "जागा", val: getEnvironmentLabel(plant.environment) },
              { icon: CheckCircle2, label: "देखभालीची पातळी", val: plant.care_level },
              { icon: ShieldAlert, label: "पाळीव प्राण्यांसाठी सुरक्षितता", val: plant.pet_safety },
            ]
              .filter((x) => x.val)
              .map(({ icon: Icon, label, val }) => (
                <div key={label} className="p-3.5 rounded-xl bg-cream border border-sage/70">
                  <div className="flex items-center gap-2 text-forest font-semibold text-xs mb-1">
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </div>
                  <p className="text-ink/85 text-sm">{val}</p>
                </div>
              ))}
          </div>
        </section>
      </div>

      {/* Sticky Mobile Purchase Bar */}
      <div className="md:hidden fixed bottom-16 inset-x-0 z-30 bg-white border-t border-sage px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
        <div>
          <span className="block text-[11px] text-ink/60">अंदाजित किंमत</span>
          <span className="text-lg font-bold text-forest">
            {formatINR(outOfStock ? plant.sale_price : total)}
          </span>
        </div>
        <button
          type="button"
          disabled={outOfStock}
          onClick={() => setModalOpen(true)}
          className="flex-1 py-3 px-4 rounded-xl bg-forest text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:bg-ink/30"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{outOfStock ? "सध्या उपलब्ध नाही" : "खरेदी करा"}</span>
        </button>
      </div>

      <WhatsAppPurchaseModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        plant={plant}
        quantity={qty}
        settings={settings}
      />
    </>
  );
}
