import type { Movie } from "./Movie";

export interface Director {
  id: number
  fullName: string
  movies: Movie[]
}