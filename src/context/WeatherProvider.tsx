import { useCityQuery, useWeatherQuery } from "../hooks/useWeatherApi";
import { useRecentCities } from "../hooks/useRecentCities";
import { useUnitsSettings } from "../hooks/useUnitsSettings";
import { WeatherContext } from "./WeatherContext";
import type { ReactNode } from "react";

export const WeatherProvider = ({ children }: { children: ReactNode }) => {
    const cityQuery = useCityQuery();
    const { recentCities, addRecentCity } = useRecentCities();
    const weatherQuery = useWeatherQuery(recentCities.at(-1));
    const { unitSystem, units, toggleUnitSystem } = useUnitsSettings();

    return (
        <WeatherContext.Provider
            value={{
                cityQuery,
                weatherQuery,
                recentCities,
                addRecentCity,
                unitSystem,
                units,
                toggleUnitSystem,
            }}
        >
            {children}
        </WeatherContext.Provider>
    );
};
