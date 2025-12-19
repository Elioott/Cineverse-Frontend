import { useNavigate, useParams } from "react-router-dom";
import { MovieService } from "../../services/movie.service.ts";
import { useQuery } from "@tanstack/react-query";
import styled from "styled-components";
import { ActorCard } from "../../composants/ActorCard.tsx";
import { GenresList } from "../../composants/GenresList.tsx";
import { DirectorCard } from "../../composants/DirectorCard.tsx";
import { ActorService } from "../../services/actor.service.ts";

const ActorList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
`

export function Movie() {

  const {id} = useParams()

  const {data: movie} = useQuery({
    queryKey: ["movie", id],
    queryFn: () => MovieService.getById(id)
  })

  const genres = movie?.genres.map(
    genreRelation => genreRelation.genre
  ) || []

  const navigate = useNavigate()

  function deleteMovie() {
    MovieService.delete(id).then(() => {
      navigate("/")
    })
  }

  return (
    <>
      <h1>{movie?.title}</h1>
      <button onClick={deleteMovie}>Delete Movie</button>
      <p>Release Date : {movie?.releaseDate}</p>
      <p>{movie?.description}</p>
      <p>Duration : {movie?.duration} minutes</p>
      <img src={movie?.posterUrl} alt={movie?.title} />
      <h2>Actors</h2>
      <ActorList>
        {movie?.actors.map(movieActor => (
          <ActorCard key={movieActor.actorId} actor={movieActor.actor}/>
        ))}
      </ActorList>
      <h2>Director</h2>
      <DirectorCard director={movie?.director}/>
      <h2>Genres</h2>
      <GenresList genres={genres}/>
    </>
  )
}