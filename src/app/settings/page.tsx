"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sun,
  Moon,
  Monitor,
  Bell,
  Volume2,
  Sparkles,
  Globe,
  LogOut,
  Trash2,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import type { ThemeMode, AppLanguage } from "@/types";

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={cn(
        "press-scale relative h-7 w-12 rounded-full transition-colors",
        enabled ? "bg-emerald-500" : "bg-slate-300 dark:bg-white/15"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform",
          enabled ? "translate-x-5" : "translate-x-0.5"
        )}
      />
    </button>
  );
}

export default function SettingsPage() {
  const router = useRouter();
  const settings = useAppStore((s) => s.settings);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const dailyGoal = useAppStore((s) => s.dailyGoal);
  const setDailyGoal = useAppStore((s) => s.setDailyGoal);
  const profile = useAppStore((s) => s.profile);
  const logout = useAppStore((s) => s.logout);
  const resetProgress = useAppStore((s) => s.resetProgress);
  const [confirmReset, setConfirmReset] = useState(false);

  const themeOptions: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "system", label: "System", icon: Monitor },
  ];

  const langOptions: { id: AppLanguage; label: string }[] = [
    { id: "en", label: "English" },
    { id: "bn", label: "বাংলা" },
  ];

  return (
    <div className="space-y-5 pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Customize PhraseFlow to fit how you learn.
        </p>
      </div>

      <GlassCard className="p-5">
        <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Theme</p>
        <div className="grid grid-cols-3 gap-2">
          {themeOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => updateSettings({ theme: opt.id })}
              className={cn(
                "press-scale flex flex-col items-center gap-1.5 rounded-2xl border py-3.5 text-xs font-medium",
                settings.theme === opt.id
                  ? "border-transparent bg-gradient-to-br from-indigo-500 to-purple-500 text-white"
                  : "border-slate-200 bg-white/60 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              )}
            >
              <opt.icon className="h-4.5 w-4.5" />
              {opt.label}
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          <Globe className="h-4 w-4 text-indigo-500" /> Language
        </div>
        <div className="grid grid-cols-2 gap-2">
          {langOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => updateSettings({ language: opt.id })}
              className={cn(
                "press-scale rounded-2xl border py-3 text-sm font-medium",
                settings.language === opt.id
                  ? "border-transparent bg-gradient-to-br from-indigo-500 to-purple-500 text-white"
                  : "border-slate-200 bg-white/60 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Daily Goal</p>
        <div className="grid grid-cols-4 gap-2">
          {[5, 10, 15, 20].map((g) => (
            <button
              key={g}
              onClick={() => setDailyGoal(g)}
              className={cn(
                "press-scale rounded-2xl border py-3 text-sm font-medium",
                dailyGoal === g
                  ? "border-transparent bg-gradient-to-br from-indigo-500 to-purple-500 text-white"
                  : "border-slate-200 bg-white/60 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              )}
            >
              {g}
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="divide-y divide-slate-200/70 p-1 dark:divide-white/10">
        {[
          { key: "notifications" as const, label: "Notifications", icon: Bell },
          { key: "sound" as const, label: "Sound", icon: Volume2 },
          { key: "animations" as const, label: "Animations", icon: Sparkles },
        ].map((item) => (
          <div key={item.key} className="flex items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-3">
              <item.icon className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
            </div>
            <Toggle
              enabled={settings[item.key]}
              onChange={() => updateSettings({ [item.key]: !settings[item.key] })}
            />
          </div>
        ))}
      </GlassCard>

      <GlassCard className="p-5">
        <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Account</p>
        <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
          {profile.isLoggedIn ? `Signed in as ${profile.email}` : "You're browsing as a guest."}
        </p>
        <div className="flex flex-wrap gap-2">
          {profile.isLoggedIn ? (
            <button
              onClick={() => {
                logout();
                router.push("/login");
              }}
              className="press-scale flex items-center gap-1.5 rounded-full bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-500"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          ) : (
            <button
              onClick={() => router.push("/login")}
              className="press-scale rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 text-sm font-semibold text-white"
            >
              Sign In
            </button>
          )}
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <p className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-100">Danger Zone</p>
        <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
          This clears favorites, notes, completed phrases, and streaks stored on this device.
        </p>
        {confirmReset ? (
          <div className="flex gap-2">
            <button
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
              className="press-scale rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white"
            >
              Confirm Reset
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="press-scale rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-500 dark:bg-white/10 dark:text-slate-300"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            className="press-scale flex items-center gap-1.5 rounded-full bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-500"
          >
            <Trash2 className="h-4 w-4" /> Reset Progress
          </button>
        )}
      </GlassCard>
    </div>
  );
}
