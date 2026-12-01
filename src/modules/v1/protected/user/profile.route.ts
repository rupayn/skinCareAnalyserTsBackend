import { statusCode200, statusCode500 } from "@/config";
import { genericErrorResponseSchema } from "@/features";
import { getUserDetailsSchema } from "@/features/zod/schema/user/profile";
import {
  genericErrorResponseSchemaStructure,
  genericSuccessResponseSchemaStructure,
} from "@/utils/responseStructure";
import { createRoute } from "@hono/zod-openapi";

export const getUserDetailsRoute = createRoute({
  method: "get",
  path: "/profile",
  summary: "User details",
  description: "Get profile details",
  tags: ["user"],
  responses: {
    ...genericSuccessResponseSchemaStructure(statusCode200, getUserDetailsSchema, "user got"),
    ...genericErrorResponseSchemaStructure(
      statusCode500,
      genericErrorResponseSchema,
      "Internal server error"
    ),
  },
});
