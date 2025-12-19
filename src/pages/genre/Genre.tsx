import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { GenreService } from "../../services/genre.service.ts";
import { MovieCard } from "../../composants/MovieCard.tsx";

export function Genre() {

  const {id} = useParams()

  const {data: genre} = useQuery({
    queryKey: ["genre", id],
    queryFn: () => GenreService.getById(id)
  })

  const navigate = useNavigate()

  function deleteGenre() {
    GenreService.delete(id).then(() => {
      navigate("/")
    })
  }

  return (
    <>
      <h1>Genre : {genre?.name}</h1>
      <button onClick={deleteGenre}>Delete Genre</button>
      <h2>Movies Related :</h2>
      {genre?.movies?.map((movieGenre) => (
        <Link key={movieGenre.movie.id} to={`/film/${movieGenre.movieId}`}>
          <MovieCard film={movieGenre.movie}/>
        </Link>
      ))}
    </>
  )
}