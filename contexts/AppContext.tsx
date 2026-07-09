"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { defaultTransactions } from "@/lib/data";
import { AppState, Transaction, UserProfile } from "@/lib/types";
import { calculateDay, dateDaysAgo } from "@/lib/utils";

const STORAGE_KEY = "first-moon-state-v1";

const initialState: AppState = {
  user: {
    name: "현민",
    moveInDate: dateDaysAgo(6),
    persona: "처음 자취하는 사람",
    needs: ["저렴한 음식점", "혼밥 장소", "생활비 관리"],
    budget: 600000,
    onboarded: true,
    guardianType: "parents",
  },
  completedMissions: ["m1", "m2", "m3", "m4"],
  favoritePlaceIds: ["rabbit-bowl", "moon-mart"],
  viewedPlaceIds: ["campus-meal", "daeyeon-pharmacy", "rabbit-bowl"],
  transactions: defaultTransactions,
  guardianShareCount: 0,
};

interface AppContextValue extends AppState {
  hydrated: boolean;
  day: number;
  updateUser: (profile: Partial<UserProfile>) => void;
  toggleMission: (id: string) => void;
  toggleFavorite: (id: string) => void;
  markViewed: (id: string) => void;
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  resetApp: () => void;
  recordGuardianShare: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Partial<AppState>;
        setState({
          ...initialState,
          ...parsed,
          user: { ...initialState.user, ...parsed.user },
          guardianShareCount: parsed.guardianShareCount ?? 0,
        });
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const value = useMemo<AppContextValue>(() => ({
    ...state,
    hydrated,
    day: calculateDay(state.user.moveInDate),
    updateUser: (profile) => setState((current) => ({ ...current, user: { ...current.user, ...profile } })),
    toggleMission: (id) => setState((current) => ({
      ...current,
      completedMissions: current.completedMissions.includes(id)
        ? current.completedMissions.filter((missionId) => missionId !== id)
        : [...current.completedMissions, id],
    })),
    toggleFavorite: (id) => setState((current) => ({
      ...current,
      favoritePlaceIds: current.favoritePlaceIds.includes(id)
        ? current.favoritePlaceIds.filter((placeId) => placeId !== id)
        : [...current.favoritePlaceIds, id],
    })),
    markViewed: (id) => setState((current) => ({
      ...current,
      viewedPlaceIds: current.viewedPlaceIds.includes(id) ? current.viewedPlaceIds : [...current.viewedPlaceIds, id],
    })),
    addTransaction: (transaction) => setState((current) => ({
      ...current,
      transactions: [{ ...transaction, id: `t-${Date.now()}` }, ...current.transactions],
    })),
    deleteTransaction: (id) => setState((current) => ({
      ...current,
      transactions: current.transactions.filter((transaction) => transaction.id !== id),
    })),
    recordGuardianShare: () => setState((current) => ({
      ...current,
      guardianShareCount: current.guardianShareCount + 1,
      lastGuardianShareAt: new Date().toISOString(),
    })),
    resetApp: () => {
      setState(initialState);
      window.localStorage.removeItem(STORAGE_KEY);
    },
  }), [state, hydrated]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}
