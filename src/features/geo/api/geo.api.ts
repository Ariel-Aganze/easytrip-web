import { apiFetch } from "@/lib/api-client";
import type { City, Country, Currency } from "@/features/geo/types";

interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[] }
function toArray<T>(d: T[] | Paginated<T>): T[] { return Array.isArray(d) ? d : d.results; }

// Public endpoints (AllowAny). Countries/currencies are unpaginated; cities paginate.
export function listCountries(signal?: AbortSignal): Promise<Country[]> {
  return apiFetch<Country[] | Paginated<Country>>("/geo/countries/", { auth: false, signal }).then(toArray);
}

export function listCurrencies(signal?: AbortSignal): Promise<Currency[]> {
  return apiFetch<Currency[] | Paginated<Currency>>("/geo/currencies/", { auth: false, signal }).then(toArray);
}

export function listCities(signal?: AbortSignal): Promise<City[]> {
  return apiFetch<City[] | Paginated<City>>("/geo/cities/", { auth: false, signal }).then(toArray);
}