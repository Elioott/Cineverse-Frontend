import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { MovieCard } from "../../composants/MovieCard.tsx";
import { ActorService } from "../../services/actor.service.ts";
import { AdminAction } from "../../composants/AdminAction.tsx";

export function Actor() {

  const {id} = useParams()

  const {data: actor} = useQuery({
    queryKey: ["actors", id],
    queryFn: () => ActorService.getById(id)
  })

  const navigate = useNavigate()

  function deleteActor() {
    ActorService.delete(id).then(() => {
      navigate("/")
    })
  }

  return (
    <>
      <h1>Actor : {actor?.fullName}</h1>
      <AdminAction name={"delete"} handleAction={deleteActor} />
      <h2>Movies Related :</h2>
      {actor?.movies?.map((movieGenre) => (
        <Link key={movieGenre.movie.id} to={`/film/${movieGenre.movieId}`}>
          <MovieCard film={movieGenre.movie}/>
        </Link>
      ))}
    </>
  )
}