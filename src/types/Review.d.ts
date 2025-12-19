import type { Movie } from "./Movie";
import type { User } from "./User";

export interface Review {
  id: number
  rating: number
  comment?: string | null
  userId: number
  movieId: number
  user: User
  movie: Movie
  createdAt: Date
}