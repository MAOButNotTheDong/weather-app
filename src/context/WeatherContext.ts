import { createContext } from "react";
import type { City } from "../types/city";
import type { ShowingUnits, UnitSystem } from "../types/weather";
import type { useCityQuery, useWeatherQuery } from "../hooks/useWeatherApi";

export interface WeatherContextType {
    cityQuery: ReturnType<typeof useCityQuery>;
    weatherQuery: ReturnType<typeof useWeatherQuery>;
    recentCities: City[];
    addRecentCity: (city: City) => void;
    unitSystem: UnitSystem;
    units: ShowingUnits;
    toggleUnitSystem: () => void;
}

export const WeatherContext = createContext<WeatherContextType | undefined>(
    undefined,
);
