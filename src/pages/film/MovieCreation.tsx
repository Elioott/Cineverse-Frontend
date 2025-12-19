import Form from "@rjsf/core"
import validator from "@rjsf/validator-ajv8"
import type { JSONSchema7 } from "json-schema"
import { useNavigate } from "react-router-dom"

import { MovieService } from "../../services/movie.service.ts"
import { DirectorService } from "../../services/director.service.ts"
import { GenreService } from "../../services/genre.service"
import { ActorService } from "../../services/actor.service"
import { useQuery } from "@tanstack/react-query";

export function MovieCreation() {
  const navigate = useNavigate()

  const {data: genres} = useQuery({
    queryKey: ["genres"],
    queryFn: () => GenreService.getAll(),
    initialData: []
  })

  const {data: actors} = useQuery({
    queryKey: ["actors"],
    queryFn: () => ActorService.getAll(),
    initialData: []
  })

  const {data: realisateurs} = useQuery({
    queryKey: ["realisateurs"],
    queryFn: () => DirectorService.getAll(),
    initialData: []
  })

  interface MovieCreateForm {
    title: string
    description?: string
    releaseDate?: string
    duration?: number
    posterUrl?: string
    directorId?: number
    genres?: number[]
    actors?: number[]
  }

  async function onSubmit({ formData }: { formData: MovieCreateForm }) {
    await MovieService.create({
      ...formData,
      releaseDate: formData.releaseDate
        ? new Date(formData.releaseDate)
        : undefined,
    })

    navigate("/admin")
  }

  const schema: JSONSchema7 = {
    title: "Créer un film",
    type: "object",
    required: ["title"],
    properties: {
      title: {
        type: "string",
        title: "Titre",
      },
      description: {
        type: "string",
        title: "Description",
      },
      releaseDate: {
        type: "string",
        format: "date",
        title: "Date de sortie",
      },
      duration: {
        type: "number",
        title: "Durée (minutes)",
      },
      posterUrl: {
        type: "string",
        title: "URL de l’affiche",
      },
      directorId: {
        type: "number",
        title: "Réalisateur",
        enum: realisateurs.map(r => r.id),
        enumNames: realisateurs.map(r => r.fullName),
      },
      genres: {
        type: "array",
        title: "Genres",
        items: {
          type: "number",
          enum: genres.map(g => g.id),
          enumNames: genres.map(g => g.name),
        },
        uniqueItems: true,
      },
      actors: {
        type: "array",
        title: "Acteurs",
        items: {
          type: "number",
          enum: actors.map(a => a.id),
          enumNames: actors.map(a => a.fullName),
        },
        uniqueItems: true,
      },
    },
  }

  return (
    <Form
      schema={schema}
      validator={validator}
      onSubmit={onSubmit}
    />
  )
}