"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Heart, PhoneCall } from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const items = [
    { href: "/", label: "मुख्यपृष्ठ", icon: Home },
    { href: "/plants", label: "शोधा", icon: Search },
    { href: "/favorites", label: "आवडती झाडे", icon: Heart },
    { href: "/contact", label: "संपर्क", icon: PhoneCall },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-sage grid grid-cols-4 h-16">
      {items.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              active ? "text-forest" : "text-ink/65"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
