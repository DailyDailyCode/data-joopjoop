import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProvider } from "@/contexts/AppContext";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "첫 달 — 새로운 동네가 내 동네가 되기까지",
  description: "낯선 동네에서의 첫 30일, 달토끼 보름이와 함께하는 생활 적응 서비스",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f6ef",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
