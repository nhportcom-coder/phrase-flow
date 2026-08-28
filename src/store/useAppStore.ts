"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  Note,
  RoadmapProgress,
  Settings,
  UserProfile,
} from "@/types";

function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

interface CompletedEntry {
  completedAt: string;
}

interface AppState {
  hasHydrated: boolean;
  favorites: string[];
  completed: Record<string, CompletedEntry>;
  notes: Record<string, Note>;
  dailyGoal: number;
  history: Record<string, number>;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  roadmapProgress: RoadmapProgress;
  currentRoadmapLevel: string;
  settings: Settings;
  profile: UserProfile;
  recentSearches: string[];
  practiceCorrect: number;
  practiceTotal: number;

  setHasHydrated: (v: boolean) => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  markCompleted: (id: string) => void;
  unmarkCompleted: (id: string) => void;
  isCompleted: (id: string) => boolean;
  todayCompletedCount: () => number;
  addOrUpdateNote: (phraseId: string, text: string) => void;
  deleteNote: (phraseId: string) => void;
  setDailyGoal: (n: number) => void;
  updateSettings: (partial: Partial<Settings>) => void;
  toggleRoadmapTopic: (levelId: string, topicId: string) => void;
  setCurrentRoadmapLevel: (levelId: string) => void;
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  login: (name: string, email: string) => void;
  logout: () => void;
  recordPractice: (correct: boolean) => void;
  resetProgress: () => void;
}

const defaultSettings: Settings = {
  theme: "light",
  language: "en",
  notifications: true,
  sound: true,
  animations: true,
};

const defaultProfile: UserProfile = {
  isLoggedIn: false,
  name: "Guest Learner",
  email: "",
  avatarEmoji: "🎓",
  joinedAt: new Date().toISOString(),
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      favorites: [],
      completed: {},
      notes: {},
      dailyGoal: 5,
      history: {},
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      roadmapProgress: {},
      currentRoadmapLevel: "level-1",
      settings: defaultSettings,
      profile: defaultProfile,
      recentSearches: [],
      practiceCorrect: 0,
      practiceTotal: 0,

      setHasHydrated: (v) => set({ hasHydrated: v }),

      toggleFavorite: (id) =>
        set((state) => {
          const isFav = state.favorites.includes(id);
          return {
            favorites: isFav
              ? state.favorites.filter((f) => f !== id)
              : [...state.favorites, id],
          };
        }),

      isFavorite: (id) => get().favorites.includes(id),

      markCompleted: (id) =>
        set((state) => {
          if (state.completed[id]) return state;
          const today = todayKey();
          const newHistory = {
            ...state.history,
            [today]: (state.history[today] || 0) + 1,
          };

          // recompute streak
          let streak = 0;
          const cursor = new Date();
          while (true) {
            const key = todayKey(cursor);
            if (newHistory[key] && newHistory[key] > 0) {
              streak += 1;
              cursor.setDate(cursor.getDate() - 1);
            } else {
              break;
            }
          }

          const longest = Math.max(state.longestStreak, streak);

          return {
            completed: {
              ...state.completed,
              [id]: { completedAt: new Date().toISOString() },
            },
            history: newHistory,
            currentStreak: streak,
            longestStreak: longest,
            lastActiveDate: today,
          };
        }),

      unmarkCompleted: (id) =>
        set((state) => {
          const next = { ...state.completed };
          delete next[id];
          return { completed: next };
        }),

      isCompleted: (id) => Boolean(get().completed[id]),

      todayCompletedCount: () => {
        const today = todayKey();
        return get().history[today] || 0;
      },

      addOrUpdateNote: (phraseId, text) =>
        set((state) => {
          const existing = state.notes[phraseId];
          const now = new Date().toISOString();
          return {
            notes: {
              ...state.notes,
              [phraseId]: {
                phraseId,
                text,
                createdAt: existing?.createdAt || now,
                updatedAt: now,
              },
            },
          };
        }),

      deleteNote: (phraseId) =>
        set((state) => {
          const next = { ...state.notes };
          delete next[phraseId];
          return { notes: next };
        }),

      setDailyGoal: (n) => set({ dailyGoal: n }),

      updateSettings: (partial) =>
        set((state) => ({ settings: { ...state.settings, ...partial } })),

      toggleRoadmapTopic: (levelId, topicId) =>
        set((state) => {
          const level = state.roadmapProgress[levelId] || {};
          return {
            roadmapProgress: {
              ...state.roadmapProgress,
              [levelId]: { ...level, [topicId]: !level[topicId] },
            },
          };
        }),

      setCurrentRoadmapLevel: (levelId) =>
        set({ currentRoadmapLevel: levelId }),

      addRecentSearch: (term) =>
        set((state) => {
          const trimmed = term.trim();
          if (!trimmed) return state;
          const filtered = state.recentSearches.filter(
            (t) => t.toLowerCase() !== trimmed.toLowerCase()
          );
          return { recentSearches: [trimmed, ...filtered].slice(0, 8) };
        }),

      clearRecentSearches: () => set({ recentSearches: [] }),

      login: (name, email) =>
        set({
          profile: {
            isLoggedIn: true,
            name: name || "English Learner",
            email,
            avatarEmoji: "🎓",
            joinedAt: new Date().toISOString(),
          },
        }),

      logout: () => set({ profile: { ...defaultProfile, isLoggedIn: false } }),

      recordPractice: (correct) =>
        set((state) => ({
          practiceTotal: state.practiceTotal + 1,
          practiceCorrect: state.practiceCorrect + (correct ? 1 : 0),
        })),

      resetProgress: () =>
        set({
          favorites: [],
          completed: {},
          notes: {},
          history: {},
          currentStreak: 0,
          longestStreak: 0,
          lastActiveDate: null,
          roadmapProgress: {},
          practiceCorrect: 0,
          practiceTotal: 0,
        }),
    }),
    {
      name: "phraseflow-store",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
      skipHydration: false,
    }
  )
);
