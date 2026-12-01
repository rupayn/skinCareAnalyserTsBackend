import type { RouteHandler } from "@hono/zod-openapi";
import type { Context } from "hono";
import type { getUserDetailsRoute } from "./profile.route";
import { statusCode200 } from "@/config";
import { successResponse } from "@/utils/responseStructure";

export const getUserDetailsController: RouteHandler<typeof getUserDetailsRoute> = (
  context: Context
) =>
  context.json(
    successResponse({
      message: "User found",
      data: {
        userId: context.get("auth"),
      },
    }),
    statusCode200
  );
