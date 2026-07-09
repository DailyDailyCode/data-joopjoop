"use client";

import { usePathname } from "next/navigation";
import { BottomNav } from "./BottomNav";
import { Logo } from "./Logo";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const onboarding = pathname === "/onboarding";
  if (onboarding) return <main>{children}</main>;
  return (
    <div className="site-shell">
      <header className="desktop-header">
        <Logo />
        <span className="header-location">부경대학교 대연캠퍼스 · 샘플 지역</span>
      </header>
      <main className="app-main">{children}</main>
      <BottomNav />
    </div>
  );
}
