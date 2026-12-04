import { createMiddleware } from "hono/factory";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import type { Context } from "hono";
import { verifyJwtToken } from "@/utils/jwtHelper";
import { envs, statusCode401 } from "@/config";
import { ApiError } from "@/lib";
import { ErrorCodeEnums } from "@/features";
import { generateAccessToken } from "@/modules/v1/public";

const isProd = envs.NODE_ENV === "production";

export const baseCookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: "Strict" as const,
  path: "/",
  ...(isProd && { prefix: "host" as const }),
};

export const unauthorizedAccessApiErrorThrowFunction = (): never => {
  throw new ApiError({
    statusCode: statusCode401,
    message: "Invalid or expired session",
    code: ErrorCodeEnums.UNAUTHORIZED,
  });
};

const readCookie = (context: Context, name: string): string | undefined =>
  isProd ? getCookie(context, name, "host") : getCookie(context, name);

const isAccessTokenValid = async (
  accessToken: string | undefined,
  userId: string
): Promise<boolean> => {
  if (!accessToken) {
    return false;
  }
  try {
    const access = await verifyJwtToken(accessToken, envs.JWT_ACCESS_SECRET);
    return access.sub === userId;
  } catch {
    return false;
  }
};
// oxlint-disable max-statements
export const authMiddleware = createMiddleware(async (context: Context, next) => {
  const refreshToken = readCookie(context, "refresh_token");
  const accessToken = readCookie(context, "access_token");

  if (refreshToken === undefined) {
    deleteCookie(context, "access_token", baseCookieOptions);
    return unauthorizedAccessApiErrorThrowFunction();
  }

  const payload = await verifyJwtToken(refreshToken, envs.JWT_ACCESS_SECRET).catch(() => null);

  if (payload === null) {
    deleteCookie(context, "access_token", baseCookieOptions);
    return unauthorizedAccessApiErrorThrowFunction();
  }

  const userId = payload.sub as string;
  const needsNewAccessToken = !(await isAccessTokenValid(accessToken, userId));

  // oxlint-disable no-magic-numbers
  if (needsNewAccessToken) {
    const newAccessToken = await generateAccessToken(userId);
    setCookie(context, "access_token", newAccessToken, {
      ...baseCookieOptions,
      maxAge: 60 * 15,
    });
  }

  context.set("auth", { userId });
  await next();
});
