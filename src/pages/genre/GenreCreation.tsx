import validator from "@rjsf/validator-ajv8";
import type { JSONSchema7 } from "json-schema";
import Form from "@rjsf/core";
import { DirectorService } from "../../services/director.service.ts";
import { useNavigate } from "react-router-dom";
import { GenreService } from "../../services/genre.service.ts";

export function GenreCreation() {

  const navigate = useNavigate()

  const schema: JSONSchema7 = {
    title: `Genre Creation`,
    type: "object",
    properties: {
      name: { type: "string" },
    },
    required: ["name"],
  }

  async function onSubmit(data) {
    GenreService.create(data.formData).then(() => {
      navigate(`/admin`)
    })
  }
  return (
    <Form schema={schema} validator={validator} onSubmit={onSubmit}/>
  )
}