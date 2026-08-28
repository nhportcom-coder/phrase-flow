"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { ThemeManager } from "./ThemeManager";
import { PageTransition } from "./PageTransition";
import { PhrasesProvider } from "@/lib/PhrasesProvider";

const NO_SHELL_ROUTES = ["/login", "/register", "/forgot-password"];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const bare = NO_SHELL_ROUTES.some((r) => pathname.startsWith(r));

  if (bare) {
    return (
      <div className="app-bg-gradient min-h-screen">
        <ThemeManager />
        <PhrasesProvider>
          <PageTransition>{children}</PageTransition>
        </PhrasesProvider>
      </div>
    );
  }

  return (
    <div className="app-bg-gradient min-h-screen">
      <ThemeManager />
      <PhrasesProvider>
        <div className="mx-auto flex w-full max-w-[1400px]">
          <Sidebar />
          <main className="min-w-0 flex-1 px-4 pb-safe-nav pt-safe-header sm:px-6 md:px-10 md:pb-12 md:pt-10">
            <div className="mx-auto w-full max-w-6xl">
              <PageTransition>{children}</PageTransition>
            </div>
          </main>
        </div>
        <BottomNav />
      </PhrasesProvider>
    </div>
  );
}
