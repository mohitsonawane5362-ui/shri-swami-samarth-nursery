"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Heart, Menu, MessageCircle, Sprout, X } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "@/lib/marathi";
import type { BusinessSettings } from "@/types/database";

export function Header({ settings }: { settings: BusinessSettings }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      try {
        const raw = localStorage.getItem("hirvai_favorites");
        const arr = raw ? JSON.parse(raw) : [];
        setFavCount(Array.isArray(arr) ? arr.length : 0);
      } catch {
        setFavCount(0);
      }
    };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("hirvai-fav-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("hirvai-fav-change", sync);
    };
  }, []);

  const waUrl = buildGeneralWhatsAppUrl(settings.whatsapp_number, settings.business_name);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-sage">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          {settings.logo_url ? (
            <img
              src={settings.logo_url}
              alt={settings.business_name}
              className="w-9 h-9 rounded-xl object-cover border border-sage"
            />
          ) : (
            <div className="w-9 h-9 rounded-xl bg-forest text-white flex items-center justify-center shrink-0">
              <Sprout className="w-5 h-5" />
            </div>
          )}
          <div className="truncate">
            <span className="block text-lg font-bold text-forest leading-tight">
              {settings.business_name}
            </span>
            <span className="hidden sm:block text-[11px] text-ink/60 truncate">
              {settings.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-ink/85">
          <Link href="/" className="hover:text-forest transition">मुख्यपृष्ठ</Link>
          <Link href="/plants" className="hover:text-forest transition">सर्व झाडे</Link>
          <Link href="/#categories" className="hover:text-forest transition">झाडांचे प्रकार</Link>
          <Link href="/about" className="hover:text-forest transition">आमच्याबद्दल</Link>
          <Link href="/contact" className="hover:text-forest transition">संपर्क</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/favorites"
            aria-label="आवडती झाडे"
            className="relative p-2.5 rounded-xl bg-sage/60 text-forest hover:bg-sage transition"
          >
            <Heart className="w-5 h-5" />
            {favCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-forest text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {favCount}
              </span>
            )}
          </Link>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="व्हॉट्सअॅप संपर्क"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-forest text-white text-sm font-medium hover:bg-forest/90 transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">व्हॉट्सअॅप</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="मेनू"
            className="md:hidden p-2 rounded-xl border border-sage text-forest"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-sage px-4 py-3 space-y-1">
          {[
            { href: "/", label: "मुख्यपृष्ठ" },
            { href: "/plants", label: "सर्व झाडे" },
            { href: "/#categories", label: "झाडांचे प्रकार" },
            { href: "/favorites", label: "आवडती झाडे" },
            { href: "/about", label: "आमच्याबद्दल" },
            { href: "/contact", label: "संपर्क" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-ink hover:bg-sage/60 font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
