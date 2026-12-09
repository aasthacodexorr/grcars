"use client";

import { useCallback, useEffect, useState } from "react";

export const RECENT_SEARCHES_STORAGE_KEY = "grcars_recent_searches";
export const MAX_RECENT_SEARCHES = 5;

export interface BodyTypeGroup {
  id: string;
  label: string;
  matchValues: string[];
  urlValues: string[];
}

export const BODY_TYPE_GROUPS: BodyTypeGroup[] = [
  {
    id: "body-suvs",
    label: "SUVs",
    matchValues: ["suv", "sport utility vehicle", "suv-crossover", "suvs", "sport utility 4-door"],
    urlValues: ["Suvs", "Sport Utility Vehicle", "SUV-Crossover", "SUV"],
  },
  {
    id: "body-sedans",
    label: "Sedans",
    matchValues: ["sedan", "sedan 4 dr."],
    urlValues: ["Sedan", "Sedan 4 Dr."],
  },
  {
    id: "body-trucks",
    label: "Trucks",
    matchValues: ["pickup truck", "truck", "pickup-truck", "trucks", "pickup"],
    urlValues: ["Truck", "Pickup", "Pickup-Truck", "Pickup Truck"],
  },
  {
    id: "body-minivans",
    label: "Minivans",
    matchValues: ["van", "minivan-van", "minivan"],
    urlValues: ["Minivan", "Van", "Minivan-Van"],
  },
  {
    id: "body-hatchbacks",
    label: "Hatchbacks",
    matchValues: ["hatchback", "hatchback 2 dr."],
    urlValues: ["Hatchback"],
  },
  {
    id: "body-coupes",
    label: "Coupes",
    matchValues: ["coupe", "coupes", "coupe 2-door"],
    urlValues: ["Coupe"],
  },
  {
    id: "body-convertibles",
    label: "Convertibles",
    matchValues: ["convertible", "convertibles"],
    urlValues: ["Convertible"],
  },
];

export function findBodyTypeGroup(bodyType?: unknown): BodyTypeGroup | undefined {
  if (!bodyType) return undefined;
  const normalized = String(bodyType).trim().toLowerCase();
  if (!normalized) return undefined;
  return BODY_TYPE_GROUPS.find((g) => g.matchValues.includes(normalized));
}

export interface RecentSearchItem {
  id: string;
  label: string;
  url: string;
  query?: string;
  count?: number;
  timestamp: number;
}

function readRecentSearches(): RecentSearchItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCHES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is RecentSearchItem =>
          Boolean(item) &&
          typeof item === "object" &&
          typeof (item as RecentSearchItem).label === "string" &&
          typeof (item as RecentSearchItem).url === "string"
      )
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

function writeRecentSearches(items: RecentSearchItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      RECENT_SEARCHES_STORAGE_KEY,
      JSON.stringify(items.slice(0, MAX_RECENT_SEARCHES))
    );
    window.dispatchEvent(new Event("grcars:recent-searches-updated"));
  } catch (error) {
    console.error("Failed to save recent searches:", error);
  }
}

export function addRecentSearch(entry: {
  label: string;
  url: string;
  query?: string;
  count?: number;
}): void {
  const label = entry.label.trim();
  const url = entry.url.trim();
  if (!label || !url) return;

  const current = readRecentSearches();
  const normalizedLabel = label.toLowerCase();
  const filtered = current.filter(
    (item) => item.label.toLowerCase() !== normalizedLabel && item.url !== url
  );

  const next: RecentSearchItem[] = [
    {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      label,
      url,
      query: entry.query,
      count: entry.count,
      timestamp: Date.now(),
    },
    ...filtered,
  ].slice(0, MAX_RECENT_SEARCHES);

  writeRecentSearches(next);
}

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState<RecentSearchItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const sync = useCallback(() => {
    setRecentSearches(readRecentSearches());
  }, []);

  useEffect(() => {
    sync();
    setIsHydrated(true);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === RECENT_SEARCHES_STORAGE_KEY) {
        sync();
      }
    };
    window.addEventListener("storage", handleStorage);
    window.addEventListener("grcars:recent-searches-updated", sync);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("grcars:recent-searches-updated", sync);
    };
  }, [sync]);

  const removeSearch = useCallback((id: string) => {
    const next = readRecentSearches().filter((item) => item.id !== id);
    writeRecentSearches(next);
  }, []);

  const clearSearches = useCallback(() => {
    writeRecentSearches([]);
  }, []);

  return {
    recentSearches,
    isHydrated,
    removeSearch,
    clearSearches,
  };
}
