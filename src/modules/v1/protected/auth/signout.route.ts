import { statusCode200, statusCode401, statusCode500 } from "@/config";
import { genericErrorResponseSchema } from "@/features";
import { SignOutResponseSchema } from "@/features/zod/schema/user/auth";
import { authMiddleware } from "@/middleware/authJwt.middleware";
import {
  genericErrorResponseSchemaStructure,
  genericSuccessResponseSchemaStructure,
} from "@/utils/responseStructure";
import { createRoute } from "@hono/zod-openapi";

export const signOutRoute = createRoute({
  method: "delete",
  path: "/auth/signout",
  tags: ["Authentication"],
  summary: "Sign Out",
  middleware: [authMiddleware],
  description: "Signout route to get user offline",
  responses: {
    ...genericSuccessResponseSchemaStructure(
      statusCode200,
      SignOutResponseSchema,
      "Signout Successful"
    ),
    ...genericErrorResponseSchemaStructure(
      statusCode500,
      genericErrorResponseSchema,
      "Internal server error"
    ),
    ...genericErrorResponseSchemaStructure(
      statusCode401,
      genericErrorResponseSchema,
      "Authentication required"
    ),
    ...genericErrorResponseSchemaStructure(
      statusCode401,
      genericErrorResponseSchema,
      "Invalid or expired access token"
    ),
  },
});
