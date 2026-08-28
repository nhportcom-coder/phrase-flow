"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { MOBILE_NAV } from "./nav-items";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="glass-nav pb-safe fixed inset-x-0 bottom-0 z-40 flex justify-around px-2 pt-2 md:hidden">
      {MOBILE_NAV.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="tap-highlight relative flex min-w-[3.5rem] flex-col items-center gap-1 rounded-2xl px-2 py-1.5"
          >
            {active && (
              <motion.div
                layoutId="bottom-nav-active"
                className="absolute inset-x-1 top-0 h-9 rounded-2xl bg-indigo-500/10 dark:bg-indigo-400/15"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <Icon
              className={cn(
                "relative z-10 h-5 w-5 transition-colors",
                active ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"
              )}
              strokeWidth={active ? 2.4 : 2}
            />
            <span
              className={cn(
                "relative z-10 text-[10.5px] font-medium transition-colors",
                active ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"
              )}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
