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