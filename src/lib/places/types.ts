export interface VenuePin {
  id: string;
  name: string;
  category: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  website: string | null;
  wheelchair: string | null;
}
