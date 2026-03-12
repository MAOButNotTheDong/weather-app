import { useCallback, useState } from "react";
import type { ShowingUnits, UnitSystem } from "../types/weather";

const STORAGE_KEY = "settings:unit-system";

export const UNIT_SYSTEMS: Record<UnitSystem, ShowingUnits> = {
    metric: {
        temperature: "°C",
        temperature_2m: "°",
        apparent_temperature: "°",
        precipitation: "mm",
        wind_speed_10m: "km/h",
        relative_humidity_2m: "%",
    },
    imperial: {
        temperature: "°F",
        temperature_2m: "°",
        apparent_temperature: "°",
        precipitation: "inch",
        wind_speed_10m: "mph",
        relative_humidity_2m: "%",
    },
};

function loadUnitSystem(): UnitSystem {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "metric" || stored === "imperial") return stored;
    return "metric";
}

export function useUnitsSettings() {
    const [unitSystem, setUnitSystem_] = useState(loadUnitSystem);

    const units = UNIT_SYSTEMS[unitSystem];

    const toggleUnitSystem = useCallback(() => {
        setUnitSystem_((prev) => {
            const next = prev === "imperial" ? "metric" : "imperial";
            localStorage.setItem(STORAGE_KEY, next);
            return next;
        });
    }, []);

    return { unitSystem, units, toggleUnitSystem };
}
