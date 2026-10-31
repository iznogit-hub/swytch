import venues from "@/data/places/osm-venues.json";
import type { VenuePin } from "@/lib/places/types";

export type { VenuePin } from "@/lib/places/types";

let cache: VenuePin[] | null = null;

export async function loadVenues(): Promise<VenuePin[]> {
  if (!cache) cache = venues as VenuePin[];
  return cache;
}

export async function venuesNear(country: string, city?: string): Promise<VenuePin[]> {
  const all = await loadVenues();
  const countryKey = country.trim().toLowerCase();
  const cityKey = city?.trim().toLowerCase();
  const inCountry = all.filter((venue) => venue.country.toLowerCase() === countryKey);
  if (!cityKey) return inCountry;
  const inCity = inCountry.filter((venue) => venue.city.toLowerCase() === cityKey);
  return inCity.length ? inCity : inCountry;
}
