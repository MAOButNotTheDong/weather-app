import type { City } from "./city";

export type FlatItem = string | City;

export const isCity = (item: FlatItem): item is City =>
    typeof item === "object" &&
    "id" in item &&
    "latitude" in item &&
    "longitude" in item;
