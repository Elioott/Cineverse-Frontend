import type { MovieGenre } from "./MovieGenre";
import type { MovieActor } from "./MovieActor";
import type { Director } from "./Director";
import type { Review } from "./Review";
import type { Watchlist } from "./Watchlist";

export interface Movie {
  id: number
  title: string
  description?: string | null
  releaseDate?: Date | null
  duration?: number | null
  posterUrl?: string | null
  genres: MovieGenre[]
  actors: MovieActor[]
  directorId?: number | null
  director?: Director | null
  reviews: Review[]
  watchBy: Watchlist[]
  createdAt: Date
}