"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn } from "lucide-react";
import { getPhotoTypeLabel } from "@/lib/marathi";
import type { PlantImage } from "@/types/database";

export function PlantGallery({
  images,
  plantName,
}: {
  images: PlantImage[];
  plantName: string;
}) {
  const sorted = [...images].sort((a, b) => a.sort_order - b.sort_order);
  const [idx, setIdx] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  if (sorted.length === 0) return null;
  const current = sorted[idx];
  const typeMeta = getPhotoTypeLabel(current.photo_type);

  const prev = () => setIdx((i) => (i - 1 + sorted.length) % sorted.length);
  const next = () => setIdx((i) => (i + 1) % sorted.length);

  return (
    <div className="space-y-3">
      <div className="relative rounded-2xl overflow-hidden bg-white border border-sage aspect-[4/3]">
        <img
          src={current.image_url}
          alt={current.caption_mr || plantName}
          onClick={() => setFullscreen(true)}
          className="w-full h-full object-cover cursor-zoom-in"
        />

        <span
          className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${
            typeMeta.isActual
              ? "bg-forest/90 text-white"
              : "bg-amber-100/95 text-amber-950 border border-amber-300"
          }`}
        >
          {typeMeta.label}
        </span>

        <span className="absolute bottom-3 right-3 bg-ink/75 text-white text-xs px-2.5 py-1 rounded-full">
          {idx + 1} / {sorted.length}
        </span>

        <button
          type="button"
          onClick={() => setFullscreen(true)}
          aria-label="पूर्ण स्क्रीनवर पाहा"
          className="absolute top-3 right-3 p-2 rounded-xl bg-white/90 text-forest hover:bg-white shadow-sm"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {sorted.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="मागील फोटो"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-forest shadow"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="पुढील फोटो"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-forest shadow"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {current.caption_mr && (
        <p className="text-xs sm:text-sm text-ink/75 bg-sage/40 px-3.5 py-2 rounded-xl">
          {current.caption_mr}
        </p>
      )}

      <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
        {sorted.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`shrink-0 w-20 h-16 rounded-xl overflow-hidden border-2 transition ${
              i === idx ? "border-forest" : "border-transparent opacity-75 hover:opacity-100"
            }`}
          >
            <img src={img.image_url} alt={img.caption_mr || plantName} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {fullscreen && (
        <div className="fixed inset-0 z-50 bg-ink/95 flex flex-col items-center justify-center p-4">
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              type="button"
              onClick={() => setZoomed(!zoomed)}
              className="p-2.5 rounded-xl bg-white/15 text-white hover:bg-white/25"
              aria-label="झूम करा"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setFullscreen(false);
                setZoomed(false);
              }}
              className="p-2.5 rounded-xl bg-white/15 text-white hover:bg-white/25"
              aria-label="बंद करा"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <img
            src={current.image_url}
            alt={current.caption_mr || plantName}
            className={`max-h-[80vh] rounded-xl transition-transform duration-200 ${
              zoomed ? "scale-150 cursor-zoom-out" : "max-w-full object-contain cursor-zoom-in"
            }`}
            onClick={() => setZoomed(!zoomed)}
          />
          <p className="text-white/90 text-sm mt-3 text-center">
            {typeMeta.label} {current.caption_mr ? `— ${current.caption_mr}` : ""}
          </p>
        </div>
      )}
    </div>
  );
}
