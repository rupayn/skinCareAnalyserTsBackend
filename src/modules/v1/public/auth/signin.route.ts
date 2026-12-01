import { statusCode200, statusCode400, statusCode401, statusCode500 } from "@/config";
import { genericErrorResponseSchema } from "@/features";
import { signInResponseSchema, sinInRequestSchema } from "@/features/zod/schema/user/auth";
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
          schema: sinInRequestSchema,
        },
      },
    },
  },

  responses: {
    ...genericSuccessResponseSchemaStructure(
      statusCode200,
      signInResponseSchema,
      "Signin Successful"
    ),
    ...genericErrorResponseSchemaStructure(
      statusCode400,
      genericErrorResponseSchema,
      "Invalid Input"
    ),
    ...genericErrorResponseSchemaStructure(
      statusCode401,
      genericErrorResponseSchema,
      "Invalid credentials"
    ),
    ...genericErrorResponseSchemaStructure(
      statusCode500,
      genericErrorResponseSchema,
      "Internal server error"
    ),
  },
});
