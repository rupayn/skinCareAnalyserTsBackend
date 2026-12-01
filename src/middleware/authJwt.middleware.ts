import { createMiddleware } from "hono/factory";
import { getCookie } from "hono/cookie";
import type { Context } from "hono";
import { verifyJwtToken } from "@/utils/jwtHelper";
import { envs, statusCode401 } from "@/config";
import { ApiError } from "@/lib";
import { ErrorCodeEnums } from "@/features";

export const authMiddleware = createMiddleware(async (context: Context, next) => {
  const authorization = context.req.header("Authorization");

  const bearerToken = authorization?.startsWith("Bearer ")
    ? // oxlint-disable no-magic-numbers
      authorization.slice(7)
    : undefined;

  const token = bearerToken ?? getCookie(context, "access_token");
  if (token === undefined) {
    return context.json(
      {
        success: false,
        message: "Authentication required",
      },
      statusCode401
    );
  }
  try {
    const payload = await verifyJwtToken(token, envs.JWT_ACCESS_SECRET);

    context.set("auth", {
      userId: payload.sub as string,
    });
  } catch {
    throw new ApiError({
      statusCode: statusCode401,
      message: "Invalid or expired access token",
      code: ErrorCodeEnums.UNAUTHORIZED,
    });
  }

  await next();
});
