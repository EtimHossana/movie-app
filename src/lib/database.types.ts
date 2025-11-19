export interface Movie {
  id: string;
  title: string;
  description: string | null;
  release_year: number | null;
  genre: string | null;
  rating: number | null;
  duration_minutes: number | null;
  director: string | null;
  poster_url: string | null;
  backdrop_url: string | null;
}
