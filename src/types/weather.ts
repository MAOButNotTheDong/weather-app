export type Temperature = "°C" | "°F";
export type UnitSystem = "metric" | "imperial";

export interface ShowingUnits {
    temperature: Temperature;
    temperature_2m: "°";
    apparent_temperature: "°";
    precipitation: "mm" | "inch";
    wind_speed_10m: "km/h" | "mph";
    relative_humidity_2m: "%";
}

export interface UnitsFromApi {
    temperature_2m: Temperature;
    apparent_temperature: Temperature;
    precipitation: "mm" | "inch";
    wind_speed_10m: "km/h" | "mph";
    relative_humidity_2m: "%";
}

export interface CurrentWeather {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
    relative_humidity_2m: number;
}

export interface DailyWeather {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
}

export interface HourlyWeather {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
}

export interface Weather {
    latitude: number;
    longitude: number;
    current_units: UnitsFromApi;
    current: CurrentWeather;
    hourly: HourlyWeather;
    daily: DailyWeather;
}
