import type { Actor } from "../types/Actor";
import styled from "styled-components";
import { Link } from "react-router-dom";

type ActorProps = {
  actor?: Actor
}

const Container = styled(Link)`
  margin-bottom: 1em;
`

export function ActorCard({actor}: ActorProps) {
  return (
    <Container to={`/actor/${actor?.id}`}>
      <h3>{actor?.fullName}</h3>
    </Container>
  )
}