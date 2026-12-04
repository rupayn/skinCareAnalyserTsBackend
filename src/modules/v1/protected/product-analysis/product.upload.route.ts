import { statusCode200, statusCode400, statusCode401, statusCode500 } from "@/config";
import {
  contextFileUploadSchema,
  genericErrorResponseSchema,
  productContextResponseSchema,
} from "@/features";

import { authMiddleware } from "@/middleware/authJwt.middleware";
import {
  genericErrorResponseSchemaStructure,
  genericSuccessResponseSchemaStructure,
} from "@/utils/responseStructure";
import { createRoute } from "@hono/zod-openapi";

export const productContextUploadRoute = createRoute({
  method: "post",
  path: "/upload-context",
  description: "only admin can upload files",
  middleware: [authMiddleware],
  request: {
    body: {
      required: true,
      content: {
        "multipart/form-data": {
          schema: contextFileUploadSchema,
        },
      },
    },
  },
  responses: {
    ...genericSuccessResponseSchemaStructure(
      statusCode200,
      productContextResponseSchema,
      "context uploaded successfully"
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
