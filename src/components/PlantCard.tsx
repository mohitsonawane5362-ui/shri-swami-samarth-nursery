"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import {
  formatINR,
  getAvailability,
  getDiscountPercent,
  getPrimaryImage,
} from "@/lib/marathi";
import type { Plant } from "@/types/database";

export function PlantCard({ plant }: { plant: Plant }) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    try {
      const list: string[] = JSON.parse(localStorage.getItem("hirvai_favorites") || "[]");
      setFav(list.includes(plant.id));
    } catch {
      setFav(false);
    }
  }, [plant.id]);

  const toggleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const list: string[] = JSON.parse(localStorage.getItem("hirvai_favorites") || "[]");
      const next = list.includes(plant.id)
        ? list.filter((id) => id !== plant.id)
        : [...list, plant.id];
      localStorage.setItem("hirvai_favorites", JSON.stringify(next));
      setFav(next.includes(plant.id));
      window.dispatchEvent(new Event("hirvai-fav-change"));
    } catch {
      // ignore storage errors
    }
  };

  const discount = getDiscountPercent(plant.original_price, plant.sale_price);
  const avail = getAvailability(plant.stock_qty);
  const imgUrl = getPrimaryImage(plant);

  const badgeStyle =
    avail.tone === "available"
      ? "bg-sage text-forest"
      : avail.tone === "low"
      ? "bg-amber-100 text-amber-900"
      : "bg-red-100 text-red-800";

  return (
    <Link
      href={`/plants/${plant.slug}`}
      className="group bg-white rounded-2xl border border-sage/80 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
    >
      <div className="relative aspect-[4/3] bg-sage/30 overflow-hidden">
        <img
          src={imgUrl}
          alt={plant.name_mr}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        {discount > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-forest text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {discount}% सूट
          </span>
        )}
        {plant.is_demo && (
          <span className="absolute bottom-2 left-2 bg-white/90 text-ink text-[10px] font-medium px-2 py-0.5 rounded-md">
            नमुना रोप
          </span>
        )}
        <button
          type="button"
          onClick={toggleFav}
          aria-label="आवडत्या यादीत जोडा"
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:bg-white transition"
        >
          <Heart
            className={`w-4 h-4 ${fav ? "fill-red-500 text-red-500" : "text-forest"}`}
          />
        </button>
      </div>

      <div className="p-3.5 sm:p-4 flex-1 flex flex-col">
        <div className="mb-1.5">
          <span className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full ${badgeStyle}`}>
            {avail.label}
          </span>
        </div>

        <h3 className="font-bold text-ink text-sm sm:text-base line-clamp-1 group-hover:text-forest transition">
          {plant.name_mr}
        </h3>
        <p className="text-xs sm:text-sm text-ink/70 line-clamp-2 mt-1 flex-1">
          {plant.short_desc}
        </p>

        <div className="mt-3 pt-2.5 border-t border-sage/60 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-base sm:text-lg font-bold text-forest">
              {formatINR(plant.sale_price)}
            </span>
            {discount > 0 && (
              <span className="text-xs text-ink/45 line-through">
                {formatINR(plant.original_price)}
              </span>
            )}
          </div>
          <span className="text-xs font-semibold text-forest bg-sage/70 px-3 py-1.5 rounded-xl group-hover:bg-forest group-hover:text-white transition">
            अधिक माहिती
          </span>
        </div>
      </div>
    </Link>
  );
}
