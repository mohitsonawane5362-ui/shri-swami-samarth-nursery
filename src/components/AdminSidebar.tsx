"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Sprout,
  PlusCircle,
  Tags,
  Boxes,
  MessageSquareText,
  Settings,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const NAV = [
  { href: "/admin", label: "डॅशबोर्ड", icon: LayoutDashboard },
  { href: "/admin/plants", label: "सर्व झाडे", icon: Sprout },
  { href: "/admin/plants/new", label: "नवीन झाड जोडा", icon: PlusCircle },
  { href: "/admin/categories", label: "झाडांचे प्रकार", icon: Tags },
  { href: "/admin/inventory", label: "साठा व्यवस्थापन", icon: Boxes },
  { href: "/admin/enquiries", label: "ग्राहक चौकशी", icon: MessageSquareText },
  { href: "/admin/settings", label: "वेबसाइट सेटिंग्ज", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className="w-full md:w-64 bg-forest text-white md:min-h-screen p-4 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2.5 px-2 py-3 border-b border-white/15 mb-4">
          <Sprout className="w-6 h-6" />
          <span className="font-bold text-lg">हिरवाई प्रशासन</span>
        </div>
        <nav className="space-y-1">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  active ? "bg-white text-forest" : "text-white/85 hover:bg-white/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-6 flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-white/85 hover:bg-white/10 w-full"
      >
        <LogOut className="w-4 h-4" />
        <span>बाहेर पडा</span>
      </button>
    </aside>
  );
}
