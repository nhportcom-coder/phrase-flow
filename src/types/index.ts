export type { Phrase, PhraseExample, Difficulty } from "@/data/phrases";

export interface Note {
  phraseId: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

export interface DayActivity {
  date: string; // YYYY-MM-DD
  count: number;
}

export interface RoadmapTopicProgress {
  [topicId: string]: boolean;
}

export interface RoadmapProgress {
  [levelId: string]: RoadmapTopicProgress;
}

export type ThemeMode = "light" | "dark" | "system";
export type AppLanguage = "en" | "bn";

export interface UserProfile {
  isLoggedIn: boolean;
  name: string;
  email: string;
  avatarEmoji: string;
  joinedAt: string;
}

export interface Settings {
  theme: ThemeMode;
  language: AppLanguage;
  notifications: boolean;
  sound: boolean;
  animations: boolean;
}
