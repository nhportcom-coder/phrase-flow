"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, LogOut } from "lucide-react";
import { DESKTOP_NAV } from "./nav-items";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

export function Sidebar() {
  const pathname = usePathname();
  const profile = useAppStore((s) => s.profile);
  const logout = useAppStore((s) => s.logout);

  return (
    <aside className="glass-surface sticky top-0 hidden h-screen w-72 shrink-0 flex-col justify-between rounded-r-[2rem] border-y-0 border-l-0 px-5 py-8 md:flex">
      <div>
        <div className="flex items-center gap-3 px-2">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30">
            <Sparkles className="h-5.5 w-5.5" />
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              PhraseFlow
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Learn English. Speak Naturally.
            </p>
          </div>
        </div>

        <nav className="mt-9 flex flex-col gap-1">
          {DESKTOP_NAV.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "press-scale flex items-center gap-3 rounded-2xl px-4 py-2.75 text-[0.925rem] font-medium transition-colors",
                  active
                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-500/25"
                    : "text-slate-600 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10"
                )}
              >
                <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={active ? 2.4 : 2} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="rounded-2xl bg-white/60 p-4 dark:bg-white/5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-lg">
            {profile.avatarEmoji}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
              {profile.name}
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {profile.isLoggedIn ? profile.email : "Guest mode"}
            </p>
          </div>
          {profile.isLoggedIn && (
            <button
              aria-label="Log out"
              onClick={logout}
              className="press-scale grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-black/5 dark:hover:bg-white/10"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
