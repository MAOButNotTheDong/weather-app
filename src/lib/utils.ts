import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { City } from "../types/city";
import type { UnitSystem } from "../types/weather";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatCity(city: City) {
    return [...new Set([city.name, city.admin1, city.country])]
        .filter(Boolean)
        .join(", ");
}

export type ConverterField = "temperature" | "precipitation" | "wind_speed";

const converters = {
    temperature: (v: number) => (v * 9) / 5 + 32,
    precipitation: (v: number) => v * 0.03937,
    wind_speed: (v: number) => v * 0.62137,
} as const;

export function convertUnit(
    value: number,
    field: ConverterField,
    system: UnitSystem,
    precision: number = 0,
): string {
    const converted = system === "imperial" ? converters[field](value) : value;
    return converted.toFixed(precision);
}

export function toError(value: unknown): Error {
    return value instanceof Error ? value : new Error(String(value));
}
