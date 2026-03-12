import { convertUnit } from "../lib/utils";
import { getWeatherIcon } from "../lib/getWeatherIcon";
import type { DailyWeather, UnitSystem } from "../types/weather";

interface Props {
    weather?: DailyWeather;
    isLoading: boolean;
    unitSystem: UnitSystem;
}

const DailyWidget = ({ weather, isLoading, unitSystem }: Props) => {
    return (
        <div>
            <h3 className="text-start text-xl font-semibold">Daily forecast</h3>
            <div className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(103px,1fr))] justify-items-center gap-4 md:flex">
                {weather &&
                    !isLoading &&
                    weather.time.map((day, index) => {
                        const icon = getWeatherIcon(
                            weather.weather_code[index],
                        );
                        return (
                            <div
                                key={day}
                                className="flex h-41.25 w-25.75 shrink-0 flex-col items-center justify-between rounded-xl border border-neutral-600 bg-neutral-800 px-2.5 py-4 md:flex-auto"
                            >
                                <p className="text-[18px]/6">
                                    {new Date(day).toLocaleDateString("en-US", {
                                        weekday: "short",
                                    })}
                                </p>
                                <img
                                    src={icon.src}
                                    alt={icon.alt}
                                    className="size-15"
                                />
                                <div className="flex w-full justify-between">
                                    <p className="font-light">
                                        {convertUnit(
                                            weather.temperature_2m_min[index],
                                            "temperature",
                                            unitSystem,
                                        )}
                                        °
                                    </p>
                                    <p className="font-base">
                                        {convertUnit(
                                            weather.temperature_2m_max[index],
                                            "temperature",
                                            unitSystem,
                                        )}
                                        °
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                {isLoading &&
                    Array.from({ length: 7 }, (_, i) => (
                        <div
                            key={i}
                            className="h-41.25 w-25.75 rounded-xl border border-neutral-600 bg-neutral-800 md:flex-auto"
                        ></div>
                    ))}
            </div>
        </div>
    );
};

export default DailyWidget;
