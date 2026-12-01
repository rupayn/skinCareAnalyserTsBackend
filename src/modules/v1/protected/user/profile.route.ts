import { statusCode200, statusCode500 } from "@/config";
import { genericErrorResponseSchema } from "@/features";
import { getUserDetailsSchema } from "@/features/zod/schema/user/profile";
import { authMiddleware } from "@/middleware/authJwt.middleware";
import {
  genericErrorResponseSchemaStructure,
  genericSuccessResponseSchemaStructure,
} from "@/utils/responseStructure";
import { createRoute } from "@hono/zod-openapi";

export const userDetailsRoute = createRoute({
  method: "get",
  path: "/profile",
  summary: "User details",
  description: "Get profile details",
  tags: ["User"],
  middleware: [authMiddleware],
  responses: {
    ...genericSuccessResponseSchemaStructure(statusCode200, getUserDetailsSchema, "User Found"),
    ...genericErrorResponseSchemaStructure(
      statusCode500,
      genericErrorResponseSchema,
      "Internal server error"
    ),
  },
});
