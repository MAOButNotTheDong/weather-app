export interface City {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
    admin1?: string;
}

export type OnSelectCity = (city: City) => void;
