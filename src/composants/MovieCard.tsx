import type { Movie } from "../types/Movie";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
`

const Poster = styled.img`
  width: 200px;
  height: auto;
  border-radius: 10px;
`

export function MovieCard({film}: {film: Movie}) {
  return (
    <>
      <Container>
        <Poster src={film.posterUrl}/>
        {film.title}
      </Container>
    </>
  )
}