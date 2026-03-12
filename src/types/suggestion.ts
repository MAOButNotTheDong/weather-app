import type { City } from "./city";

export interface SuggestionGroup {
    groupLabel: string;
    items: City[];
}
