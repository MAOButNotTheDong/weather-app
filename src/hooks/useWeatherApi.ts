import { useCallback, useState } from "react";
import { keepPreviousData, skipToken, useQuery } from "@tanstack/react-query";
import type { City } from "../types/city";
import type { Weather } from "../types/weather";
import { ApiError } from "../types/errors";
import { useDebounce } from "./useDebounce";

interface RawCityResponse {
    results?: {
        id: number;
        name: string;
        latitude: number;
        longitude: number;
        country?: string;
        admin1?: string;
    }[];
    error?: boolean;
    reason?: string;
}

async function fetchCities(
    cityName: string,
    count: number = 10,
): Promise<City[]> {
    const params = new URLSearchParams({
        name: cityName,
        count: String(count),
        language: "en",
        format: "json",
    });
    const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?${params}`,
    );
    const data: RawCityResponse = await res.json();
    if (!res.ok) {
        const reason = data.error && data.reason ? data.reason : "";
        throw new ApiError(reason, "server");
    }

    if (!data.results?.length)
        throw new ApiError("No search result found!", "not_found");

    return data.results.map((c) => ({
        id: c.id,
        name: c.name,
        latitude: c.latitude,
        longitude: c.longitude,
        country: c.country,
        admin1: c.admin1,
    }));
}

async function fetchWeather(city: City): Promise<Weather & { city: City }> {
    const params = new URLSearchParams({
        latitude: String(city.latitude),
        longitude: String(city.longitude),
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        hourly: "temperature_2m,weather_code",
        current: "temperature_2m,precipitation,weather_code,wind_speed_10m,relative_humidity_2m,apparent_temperature",
        timezone: "auto",
    });
    const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?${params}`,
    );

    const data = await res.json();
    if (!res.ok) {
        const reason = data.error ? data.reason : "";
        throw new ApiError(reason, "server");
    }

    return { ...data, city };
}

export function useCityQuery() {
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 150);

    const { status, data, error, isFetching } = useQuery({
        queryKey: ["city", debouncedQuery],
        queryFn: debouncedQuery ? () => fetchCities(debouncedQuery) : skipToken,
        staleTime: Infinity,
        retry: 0,
        networkMode: "always",
    });

    const search = useCallback((query: string) => {
        setQuery(query.trim());
    }, []);

    return { status, data, error, isFetching, search };
}

export function useWeatherQuery(initialCity?: City) {
    const [query, setQuery] = useState<City | undefined>(initialCity);
    const { status, data, error, isFetching, refetch } = useQuery({
        queryKey: ["weather", query?.id],
        queryFn: query ? () => fetchWeather(query) : skipToken,
        staleTime: 15 * 60 * 1000, // 15 minutes
        retry: 1,
        networkMode: "always",
        placeholderData: keepPreviousData,
    });

    const search = useCallback((city: City) => {
        setQuery(city);
    }, []);

    return { status, data, error, isFetching, search, refetch };
}
