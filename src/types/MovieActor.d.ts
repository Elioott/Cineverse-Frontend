import type { Movie } from "./Movie";
import type { Actor } from "./Actor";

export interface MovieActor {
  movieId: number
  actorId: number
  movie: Movie
  actor: Actor
}