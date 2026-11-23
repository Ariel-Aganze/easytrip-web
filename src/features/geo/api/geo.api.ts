import { apiFetchAll } from "@/lib/pagination";
import type { City, Country, Currency } from "@/features/geo/types";


// Public endpoints (AllowAny). Countries/currencies are unpaginated; cities paginate.
export function listCountries(signal?: AbortSignal): Promise<Country[]> {
  return apiFetchAll<Country>("/geo/countries/", { auth: false, signal });
}

export function listCurrencies(signal?: AbortSignal): Promise<Currency[]> {
  return apiFetchAll<Currency>("/geo/currencies/", { auth: false, signal });
}

export function listCities(signal?: AbortSignal): Promise<City[]> {
  return apiFetchAll<City>("/geo/cities/", { auth: false, signal });
}