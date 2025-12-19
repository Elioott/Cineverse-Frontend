import validator from "@rjsf/validator-ajv8";
import type { JSONSchema7 } from "json-schema";
import Form from "@rjsf/core";
import { DirectorService } from "../../services/director.service.ts";
import { useNavigate } from "react-router-dom";
import { GenreService } from "../../services/genre.service.ts";
import { ActorService } from "../../services/actor.service.ts";

export function ActorCreation() {

  const navigate = useNavigate()

  const schema: JSONSchema7 = {
    title: `Actor Creation`,
    type: "object",
    properties: {
      fullName: { type: "string" },
    },
    required: ["fullName"],
  }

  async function onSubmit(data) {
    ActorService.create(data.formData).then(() => {
      navigate(`/admin`)
    })
  }
  return (
    <Form schema={schema} validator={validator} onSubmit={onSubmit}/>
  )
}