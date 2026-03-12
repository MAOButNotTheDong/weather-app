import { useState } from "react";
import { cn, formatCity } from "../lib/utils";

import Search from "../components/Search";
import TodayWidget from "../components/TodayWidget";
import DailyWidget from "../components/DailyWidget";
import HourlyWidget from "../components/HourlyWidget";
import { useWeatherContext } from "../hooks/useWeatherContext";
import { useSearchState } from "../hooks/useSearchState";
import type { City } from "../types/city";

interface MainProps {
    className?: string;
}

const Main = ({ className }: MainProps) => {
    const {
        cityQuery,
        weatherQuery,
        recentCities,
        addRecentCity,
        units,
        unitSystem,
    } = useWeatherContext();

    const [confirmedNotFound, setConfirmedNotFound] = useState(false);

    const { suggestions, isInProgress, isNotFound, isSearchError } =
        useSearchState(cityQuery, recentCities);

    const isWeatherLoading =
        weatherQuery.status === "pending" && weatherQuery.isFetching;

    const handleSelect = (city: City) => {
        setConfirmedNotFound(false);
        weatherQuery.search(city);
        addRecentCity(city);
    };

    const handleConfirm = () => {
        if (isNotFound) {
            setConfirmedNotFound(true);
        }
    };

    return (
        <main className={cn("flex flex-col gap-x-8 gap-y-12", className)}>
            <Search
                suggestions={suggestions}
                isNotFound={isNotFound}
                isInProgress={isInProgress}
                isSearchError={isSearchError}
                onSearch={cityQuery.search}
                initialDisplayValue={
                    recentCities.length > 0
                        ? formatCity(recentCities.at(-1)!)
                        : ""
                }
                initialQuery={recentCities.at(-1)?.name ?? ""}
                onSelect={handleSelect}
                onConfirm={handleConfirm}
            />
            {confirmedNotFound && (
                <p className="m-auto text-[28px]/6 font-bold">
                    {cityQuery.error?.message}
                </p>
            )}
            {!confirmedNotFound && (weatherQuery.data || isWeatherLoading) && (
                <div className="flex flex-col gap-8 xl:flex-row">
                    <div className="flex flex-col justify-between gap-8 xl:basis-2/3">
                        <TodayWidget
                            city={weatherQuery.data?.city}
                            weather={weatherQuery.data?.current}
                            isLoading={isWeatherLoading}
                            units={units}
                            unitSystem={unitSystem}
                        />
                        <DailyWidget
                            weather={weatherQuery.data?.daily}
                            isLoading={isWeatherLoading}
                            unitSystem={unitSystem}
                        />
                    </div>
                    <div className="xl:basis-1/3">
                        <HourlyWidget
                            key={weatherQuery.data?.city.id}
                            weather={weatherQuery.data?.hourly}
                            currentTime={weatherQuery.data?.current.time}
                            isLoading={isWeatherLoading}
                            unitSystem={unitSystem}
                        />
                    </div>
                </div>
            )}
        </main>
    );
};

export default Main;
