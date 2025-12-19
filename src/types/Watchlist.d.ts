import type { User } from "./User";
import type { Movie } from "./Movie";

export interface Watchlist {
  id: number
  userId: number
  movieId: number
  user: User
  movie: Movie
  addedAt: Date
}