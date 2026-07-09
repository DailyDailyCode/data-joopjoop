"use client";

import { BookOpen, CircleUserRound, Home, MapPin, WalletCards } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href:"/", label:"홈", icon:Home },
  { href:"/places", label:"주변", icon:MapPin },
  { href:"/guide", label:"가이드", icon:BookOpen },
  { href:"/budget", label:"생활비", icon:WalletCards },
  { href:"/profile", label:"내 정보", icon:CircleUserRound },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="bottom-nav" aria-label="주요 메뉴">
      {items.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link key={href} href={href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
            <Icon size={21} strokeWidth={active ? 2.5 : 1.8} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
