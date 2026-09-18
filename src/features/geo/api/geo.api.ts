import { apiFetch } from "@/lib/api-client";
import type { Country, Currency } from "@/features/geo/types";

// These endpoints are public (AllowAny) and unpaginated — they return plain arrays.
export function listCountries(signal?: AbortSignal): Promise<Country[]> {
  return apiFetch<Country[]>("/geo/countries/", { auth: false, signal });
}

export function listCurrencies(signal?: AbortSignal): Promise<Currency[]> {
  return apiFetch<Currency[]>("/geo/currencies/", { auth: false, signal });
}