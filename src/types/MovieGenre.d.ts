import { Movie } from './Movie'
import { Genre } from './Genre'

export interface MovieGenre {
  movieId: number
  genreId: number
  movie: Movie
  genre: Genre
}