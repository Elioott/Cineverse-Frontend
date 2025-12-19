import type { Director } from "../types/Director";
import styled from "styled-components";

type ActorProps = {
  director?: Director
}

const Container = styled.div`
  margin-bottom: 1em;
`

export function DirectorCard({director}: ActorProps) {
  return (
    <Container>
      <h3>{director?.fullName}</h3>
    </Container>
  )
}