import type { DietKey } from '../consts';

export interface Place {
  name: string;
  suburb: string;           // e.g. 'Fortitude Valley'
  kind: 'Bakery' | 'Restaurant' | 'Café' | 'Deli' | 'Market stall';
  diets: DietKey[];         // only what I've checked on the menu or with the staff
  review: string;           // my own words, after a real visit
  website?: string;
  visited: string;          // date of my visit, YYYY-MM
}

// Only places I've actually been to. Filled in once I'm living in Brisbane.
export const places: Place[] = [];
