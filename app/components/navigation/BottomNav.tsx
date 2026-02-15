"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: "home", label: "Home", href: "/" },
  { icon: "grid_view", label: "Services", href: "/sim-swap" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 flex border-t bg-white px-4 pb-6 pt-2">
      {navItems.map((item) => {
        const active = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-1 flex-col items-center gap-1 ${
              active ? "text-primary" : "text-[#45a171]"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={
                active ? { fontVariationSettings: "'FILL' 1" } : undefined
              }
            >
              {item.icon}
            </span>
            <p className="text-xs font-medium">{item.label}</p>
          </Link>
        );
      })}
    </div>
  );
}
