import { useCallback, useMemo, useRef, useState } from "react";
import { getWeatherIcon } from "../lib/getWeatherIcon";
import { cn, convertUnit } from "../lib/utils";
import { useClickOutside } from "../hooks/useClickOutside";
import type { HourlyWeather, UnitSystem } from "../types/weather";
import DropDownIcon from "../assets/images/icon-dropdown.svg?react";

interface Props {
    weather?: HourlyWeather;
    currentTime?: string;
    isLoading: boolean;
    unitSystem: UnitSystem;
}

interface HourEntry {
    formattedHour: string;
    temperature: number;
    weatherCode: number;
}

interface DayData {
    label: string;
    hours: HourEntry[];
}

function formatHour(iso: string): string {
    return new Date(iso).toLocaleTimeString("en-US", {
        hour: "numeric",
        hour12: true,
    });
}

function buildDays(weather: HourlyWeather, currentTime?: string): DayData[] {
    const currentHour = currentTime ? new Date(currentTime).getHours() : null;
    const days: DayData[] = [];
    let currentDayKey = "";
    let currentDayLabel = "";
    let hours: HourEntry[] = [];

    for (let i = 0; i < weather.time.length; i++) {
        const date = new Date(weather.time[i]);
        const dayKey = date.toDateString();

        if (dayKey !== currentDayKey) {
            if (currentDayKey) {
                days.push({ label: currentDayLabel, hours });
            }
            currentDayKey = dayKey;
            currentDayLabel = date.toLocaleDateString("en-US", {
                weekday: "long",
            });
            hours = [];
        }

        if (
            currentHour !== null &&
            days.length === 0 &&
            date.getHours() < currentHour
        ) {
            continue;
        }

        hours.push({
            formattedHour: formatHour(weather.time[i]),
            temperature: weather.temperature_2m[i],
            weatherCode: weather.weather_code[i],
        });
    }

    if (currentDayKey) {
        days.push({ label: currentDayLabel, hours });
    }

    return days;
}

const HourlyWidget = ({
    weather,
    currentTime,
    isLoading,
    unitSystem,
}: Props) => {
    const [selectedDay, setSelectedDay] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const days = useMemo(
        () => (weather ? buildDays(weather, currentTime) : []),
        [weather, currentTime],
    );

    const selectedLabel = days[selectedDay]?.label ?? "--";
    const hours = days[selectedDay]?.hours ?? [];

    useClickOutside(dropdownRef, () => setIsOpen(false));

    const handleSelect = useCallback((index: number) => {
        setSelectedDay(index);
        setIsOpen(false);
        scrollRef.current?.scrollTo(0, 0);
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) {
            if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                e.preventDefault();
                setIsOpen(true);
                setActiveIndex(selectedDay);
            }
            return;
        }

        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((i) => Math.min(i + 1, days.length - 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) => Math.max(i - 1, 0));
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleSelect(activeIndex);
        } else if (e.key === "Escape" || e.key === "Tab") {
            setIsOpen(false);
        }
    };

    return (
        <div className="flex flex-col gap-4 rounded-[20px] bg-neutral-800 py-5 md:py-6">
            <div className="flex w-full items-center justify-between px-4 md:px-6">
                <p className="text-xl">Hourly forecast</p>
                <div
                    ref={dropdownRef}
                    className="relative"
                    onKeyDown={handleKeyDown}
                >
                    <button
                        className="flex h-9.25 items-center justify-between gap-3 rounded-lg bg-neutral-600 px-4 text-base hover:bg-neutral-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-0 active:bg-neutral-300"
                        aria-haspopup="listbox"
                        aria-expanded={isOpen}
                        aria-controls="hourly-day-listbox"
                        onClick={() => {
                            setIsOpen((v) => !v);
                            setActiveIndex(selectedDay);
                        }}
                    >
                        <p>{selectedLabel}</p>
                        <DropDownIcon
                            className={cn("h-4.5 w-3 shrink-0 text-neutral-0")}
                        />
                    </button>
                    {isOpen && (
                        <ul
                            id="hourly-day-listbox"
                            role="listbox"
                            aria-label="Select day"
                            className="absolute top-full right-0 z-1000 mt-2.5 flex h-fit w-53.5 flex-col gap-1 rounded-xl border border-neutral-600 bg-neutral-800 p-2"
                        >
                            {days.map((day, index) => (
                                <li
                                    key={day.label}
                                    id={`hourly-day-${index}`}
                                    role="option"
                                    aria-selected={selectedDay === index}
                                    className={cn(
                                        "flex h-9.75 items-center rounded-lg px-2 text-left text-base hover:bg-neutral-700 active:bg-neutral-700",
                                        activeIndex === index &&
                                            "bg-neutral-700",
                                    )}
                                    onClick={() => handleSelect(index)}
                                >
                                    {day.label}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
            <div
                ref={scrollRef}
                className="flex max-h-148 flex-col gap-4 overflow-y-auto px-4 md:px-6"
            >
                {weather &&
                    !isLoading &&
                    hours.map((hour) => {
                        const icon = getWeatherIcon(hour.weatherCode);
                        return (
                            <div key={hour.formattedHour}>
                                <div className="flex h-15 w-full items-center gap-2 rounded-lg border border-neutral-600 bg-neutral-700 pr-4 pl-3">
                                    <img
                                        src={icon.src}
                                        alt={icon.alt}
                                        className="size-10"
                                    />
                                    <p className="flex-1 text-left text-xl">
                                        {hour.formattedHour}
                                    </p>
                                    <p className="text-base">
                                        {convertUnit(
                                            hour.temperature,
                                            "temperature",
                                            unitSystem,
                                        )}
                                        °
                                    </p>
                                </div>
                            </div>
                        );
                    })}
            </div>
            {isLoading &&
                Array.from({ length: 8 }, (_, index) => (
                    <div
                        key={index}
                        className="mx-4 h-15 rounded-lg border border-neutral-600 bg-neutral-700 md:mx-6"
                    ></div>
                ))}
        </div>
    );
};

export default HourlyWidget;
