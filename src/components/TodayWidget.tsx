import TodayBgSmall from "../assets/images/bg-today-small.svg";
import TodayBgLarge from "../assets/images/bg-today-large.svg";

import type {
    CurrentWeather,
    ShowingUnits,
    UnitSystem,
} from "../types/weather";
import { cn, convertUnit, formatCity, type ConverterField } from "../lib/utils";
import { getWeatherIcon } from "../lib/getWeatherIcon";
import type { City } from "../types/city";

interface Props {
    className?: string;
    city?: City;
    weather?: CurrentWeather;
    isLoading: boolean;
    units: ShowingUnits;
    unitSystem: UnitSystem;
}

type Parameter = {
    label: string;
    name:
        | "apparent_temperature"
        | "precipitation"
        | "wind_speed_10m"
        | "relative_humidity_2m";
    field?: ConverterField;
    precision?: number;
    separator: string;
};
const parameters: Parameter[] = [
    {
        label: "Feels Like",
        name: "apparent_temperature",
        field: "temperature",
        separator: "",
    },
    { label: "Humidity", name: "relative_humidity_2m", separator: "" },
    {
        label: "Wind",
        name: "wind_speed_10m",
        field: "wind_speed",
        separator: " ",
    },
    {
        label: "Precipitation",
        name: "precipitation",
        field: "precipitation",
        precision: 1,
        separator: " ",
    },
];

const TodayWidget = ({
    className,
    city,
    weather,
    isLoading,
    units,
    unitSystem,
}: Props) => {
    const icon = weather ? getWeatherIcon(weather.weather_code) : null;
    const showingCity = city ? formatCity(city) : null;

    return (
        <div className={cn("w-full", className)}>
            <div className="relative h-71.5 overflow-hidden rounded-[20px] bg-neutral-800">
                {!isLoading && weather && (
                    <>
                        <picture>
                            <source
                                srcSet={TodayBgLarge}
                                media="(min-width: 768px)"
                            />
                            <img
                                src={TodayBgSmall}
                                alt="widget background"
                                className="h-full w-full object-cover"
                            />
                        </picture>

                        <div className="absolute inset-0 flex flex-col items-center justify-between gap-x-1 gap-y-4 p-2.5 md:flex-row md:px-6">
                            <div className="xl: text-center md:max-w-95 md:text-start">
                                <h2 className="line-clamp-2 text-[28px] font-bold wrap-break-word">
                                    {showingCity}
                                </h2>
                                <p className="mt-3 font-medium">
                                    {new Date(weather.time).toLocaleDateString(
                                        "en-US",
                                        {
                                            weekday: "long",
                                            month: "short",
                                            day: "numeric",
                                            year: "numeric",
                                        },
                                    )}
                                </p>
                            </div>
                            <div className="flex flex-row items-center justify-between gap-5">
                                <img
                                    src={icon?.src}
                                    alt={icon?.alt}
                                    className="size-30"
                                />
                                <span className="font-sans text-8xl font-semibold italic">
                                    {convertUnit(
                                        weather.temperature_2m,
                                        "temperature",
                                        unitSystem,
                                    )}
                                    {units.temperature}
                                </span>
                            </div>
                        </div>
                    </>
                )}
                {isLoading && (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3.5">
                        <div className="relative flex flex-row justify-center gap-2.5">
                            <span className="size-3 rounded-full bg-neutral-0"></span>
                            <span className="relative -top-1 size-3 rounded-full bg-neutral-0"></span>
                            <span className="size-3 rounded-full bg-neutral-0"></span>
                        </div>
                        <p className="text-lg text-neutral-200">Loading...</p>
                    </div>
                )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
                {parameters.map((param, index) => {
                    return (
                        <div
                            key={index}
                            className="flex min-h-29.5 w-full flex-col justify-between overflow-hidden rounded-xl border border-neutral-600 bg-neutral-800 p-5 text-start"
                        >
                            <span className="text-lg font-medium text-neutral-200">
                                {param.label}
                            </span>
                            <span className="text-[32px]/6 font-light">
                                {!weather || isLoading
                                    ? "–"
                                    : `${param.field ? convertUnit(weather[param.name], param.field, unitSystem, param.precision) : weather[param.name]}${param.separator}${units[param.name]}`}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TodayWidget;
