import type { RouteHandler } from "@hono/zod-openapi";
import type { signOutRoute } from "./signout.route";
import type { Context } from "hono";
import { successResponse } from "@/utils/responseStructure";
import { statusCode200 } from "@/config";
import { deleteCookie } from "hono/cookie";
import { baseCookieOptions } from "@/middleware/authJwt.middleware";

export const signOutController: RouteHandler<typeof signOutRoute> = (context: Context) => {
  deleteCookie(context, "access_token", baseCookieOptions);
  deleteCookie(context, "refresh_token", baseCookieOptions);
  return context.json(
    successResponse({
      message: "Sign Out Successful",
      data: {
        success: true,
        message: "signout successful",
      },
    }),
    statusCode200
  );
};
