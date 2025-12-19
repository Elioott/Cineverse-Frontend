import type { MovieGenre } from "./MovieGenre";

export interface Genre {
  id: number
  name: string
  movies: MovieGenre[]
}