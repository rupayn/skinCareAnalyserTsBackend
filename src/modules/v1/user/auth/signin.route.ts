import { statusCode200, statusCode400, statusCode401, statusCode500 } from "@/config";
import { genericErrorResponseSchema } from "@/features";
import { signInResponse, sinInRequest } from "@/features/zod/schema/user/auth";
import {
  genericErrorResponseSchemaStructure,
  genericSuccessResponseSchemaStructure,
} from "@/utils/responseStructure";
import { createRoute } from "@hono/zod-openapi";

export const signInRoute = createRoute({
  method: "post",
  path: "/auth/signin",
  tags: ["Authentication"],
  summary: "Sign in",
  description: "Authenticate a user using email and password.",
  request: {
    body: {
      content: {
        "application/json": {
          schema: sinInRequest,
        },
      },
    },
  },

  // eslint-disable-next-line prefer-object-spread
  responses: Object.assign(
    {},
    genericSuccessResponseSchemaStructure(statusCode200, signInResponse, "Signin Successful"),
    genericErrorResponseSchemaStructure(statusCode400, genericErrorResponseSchema, "Invalid Input"),
    genericErrorResponseSchemaStructure(
      statusCode401,
      genericErrorResponseSchema,
      "Invalid credentials"
    ),
    genericErrorResponseSchemaStructure(
      statusCode500,
      genericErrorResponseSchema,
      "Internal server error"
    )
  ),
});
