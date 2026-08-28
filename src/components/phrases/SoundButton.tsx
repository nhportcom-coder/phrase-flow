"use client";

import { Volume2 } from "lucide-react";
import { useState } from "react";
import { speakPhrase } from "@/lib/speech";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export function SoundButton({
  text,
  className,
  label = "Listen",
}: {
  text: string;
  className?: string;
  label?: string;
}) {
  const soundEnabled = useAppStore((s) => s.settings.sound);
  const [playing, setPlaying] = useState(false);

  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!soundEnabled) return;
    speakPhrase(text);
    setPlaying(true);
    setTimeout(() => setPlaying(false), 900);
  };

  return (
    <button
      type="button"
      onClick={handlePlay}
      className={cn(
        "press-scale flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-2 text-sm font-medium text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300",
        playing && "scale-95",
        className
      )}
    >
      <Volume2 className="h-4 w-4" />
      {label}
    </button>
  );
}
