import type { MovieActor } from "./MovieActor";

export interface Actor {
  id: number
  fullName: string
  movies: MovieActor[]
}