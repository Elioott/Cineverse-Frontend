import type { Genre } from "../types/Genre";
import styled from "styled-components";
import { Link } from "react-router-dom";

type Props = {
  genres: Genre[]
}

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em;
`

const GenreItem = styled(Link)`
  background-color: #eee;
  border-radius: 12px;
  padding: 0.3em 0.8em;
  font-size: 0.9em;
`

export function GenresList({genres}: Props) {
  return (
    <Container>
      {genres.map(genre => (
        <GenreItem key={genre.id} to={`/genre/${genre.id}`}>
          {genre.name}
        </GenreItem>
      ))}
    </Container>
  )
}