import { useCallback, useState } from "react";
import type { City } from "../types/city";

const STORAGE_KEY = "search:recent-cities";
const CITY_HISTORY_LIMIT = 5;

function loadRecentCities(): City[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    try {
        return JSON.parse(stored);
    } catch {
        return [];
    }
}

function saveRecentCities(cities: City[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
}

export function useRecentCities() {
    const [recentCities, setRecentCities] = useState(loadRecentCities);

    const addRecentCity = useCallback((city: City) => {
        setRecentCities((prev) => {
            const filtered = prev.filter((c) => c.id !== city.id);
            const updated = [...filtered, city].slice(-CITY_HISTORY_LIMIT);
            saveRecentCities(updated);
            return updated;
        });
    }, []);

    return { recentCities, addRecentCity };
}
