import { statusCode200, statusCode400, statusCode401, statusCode500 } from "@/config";
import { genericErrorResponseSchema } from "@/features";
import { signInResponseSchema, SignUpRequestSchema } from "@/features/zod/schema/user/auth";
import {
  genericErrorResponseSchemaStructure,
  genericSuccessResponseSchemaStructure,
} from "@/utils/responseStructure";
import { createRoute } from "@hono/zod-openapi";

export const singUpRoute = createRoute({
  method: "post",
  path: "/auth/signup",
  tags: ["Authentication"],
  summary: "Sign up",
  description: "Register user",
  request: {
    body: {
      content: {
        "application/json": {
          schema: SignUpRequestSchema,
        },
      },
    },
  },
  responses: {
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
    ...genericSuccessResponseSchemaStructure(
      statusCode200,
      signInResponseSchema,
      "Account created & Signin Successful"
    ),
  },
});
