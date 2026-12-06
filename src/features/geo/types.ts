export interface Country {
  code: string;
  name: string;
  calling_code: string;
  default_currency: string | null;
  default_language: string;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  decimal_places: number;
}

export interface City {
  id: string;
  name: string;
  country: string; // ISO code
  timezone: string; // IANA, e.g. Africa/Lubumbashi
}