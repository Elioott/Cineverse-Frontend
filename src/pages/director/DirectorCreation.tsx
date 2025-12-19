import validator from "@rjsf/validator-ajv8";
import type { JSONSchema7 } from "json-schema";
import Form from "@rjsf/core";
import { DirectorService } from "../../services/director.service.ts";
import { useNavigate } from "react-router-dom";

export function DirectorCreation() {

  const navigate = useNavigate()

  const schema: JSONSchema7 = {
    title: `Director Creation`,
    type: "object",
    properties: {
      fullName: { type: "string" },
    },
    required: ["fullName"],
  }

  async function onSubmit(data) {
    DirectorService.create(data.formData).then(() => {
      navigate(`/admin`)
    })
  }
  return (
    <Form schema={schema} validator={validator} onSubmit={onSubmit}/>
  )
}

// todo : add services and api integration