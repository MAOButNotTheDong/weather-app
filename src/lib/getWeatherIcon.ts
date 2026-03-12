import sunnyIcon from "../assets/images/icon-sunny.webp?url";
import partlyCloudyIcon from "../assets/images/icon-partly-cloudy.webp?url";
import overcastIcon from "../assets/images/icon-overcast.webp?url";
import fogIcon from "../assets/images/icon-fog.webp?url";
import drizzleIcon from "../assets/images/icon-drizzle.webp?url";
import rainIcon from "../assets/images/icon-rain.webp?url";
import snowIcon from "../assets/images/icon-snow.webp?url";
import thunderstormIcon from "../assets/images/icon-storm.webp?url";

interface WeatherIcon {
    src: string;
    alt: string;
}

export function getWeatherIcon(weatherCode: number): WeatherIcon {
    if (weatherCode === 0) return { src: sunnyIcon, alt: "Sunny" };
    if (weatherCode <= 2) return { src: partlyCloudyIcon, alt: "Partly cloudy" };
    if (weatherCode === 3) return { src: overcastIcon, alt: "Overcast" };
    if (weatherCode <= 48) return { src: fogIcon, alt: "Fog" };
    if (weatherCode <= 57) return { src: drizzleIcon, alt: "Drizzle" };
    if (weatherCode <= 67) return { src: rainIcon, alt: "Rain" };
    if (weatherCode <= 77) return { src: snowIcon, alt: "Snow" };
    if (weatherCode <= 82) return { src: rainIcon, alt: "Rain showers" };
    if (weatherCode <= 86) return { src: snowIcon, alt: "Snow showers" };
    if (weatherCode >= 95) return { src: thunderstormIcon, alt: "Thunderstorm" };
    return { src: sunnyIcon, alt: "Clear" };
}
