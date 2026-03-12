import { ApiError } from "../types/errors";
import type { SuggestionGroup } from "../types/suggestion";
import type { City } from "../types/city";

type CityQuery = {
    status: string;
    data?: City[];
    error: Error | null;
    isFetching: boolean;
};

export function useSearchState(cityQuery: CityQuery, recentCities: City[]) {
    const isInProgress = cityQuery.status === "pending" && cityQuery.isFetching;

    const isNotFound =
        cityQuery.status === "error" &&
        cityQuery.error instanceof ApiError &&
        cityQuery.error.type === "not_found";

    const isSearchError = cityQuery.status === "error" && !isNotFound;

    const suggestions: SuggestionGroup[] = [];
    if (cityQuery.status === "success" && cityQuery.data) {
        suggestions.push({ groupLabel: "Searched", items: cityQuery.data });
    }
    if (recentCities.length) {
        suggestions.push({ groupLabel: "Recent Cities", items: recentCities });
    }

    return { suggestions, isInProgress, isNotFound, isSearchError };
}
