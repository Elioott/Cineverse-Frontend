import { MovieService } from "../services/movie.service.ts";
import { useQuery } from "@tanstack/react-query";
import { MovieCard } from "../composants/MovieCard.tsx";
import { Link } from "react-router-dom";
import { GenreService } from "../services/genre.service.ts";
import { GenresList } from "../composants/GenresList.tsx";
import { ActorCard } from "../composants/ActorCard.tsx";
import styled from "styled-components";
import { ActorService } from "../services/actor.service.ts";

const ActorList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
`

export function Home() {

  const {data: movies} = useQuery({
    queryKey: ["movies"],
    queryFn: () => MovieService.getAll()
  })

  const {data: genres} = useQuery({
    queryKey: ["genres"],
    queryFn: () => GenreService.getAll()
  })

  const {data: actors} = useQuery({
    queryKey: ["actors"],
    queryFn: () => ActorService.getAll()
  })

  return (
    <>
      <GenresList genres={genres || []}/>
      <h2>Movies</h2>
      {movies?.map((film) => (
        <Link key={film.id} to={`/film/${film.id}`}>
          <MovieCard key={film.id} film={film}/>
        </Link>
      ))}
      <h2>Actors</h2>
      <ActorList>
        {actors?.map(actor => (
          <ActorCard key={actor.id} actor={actor}/>
        ))}
      </ActorList>
    </>
  )
}