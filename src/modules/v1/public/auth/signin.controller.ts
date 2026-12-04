import type { RouteHandler } from "@hono/zod-openapi";
import type { signInRoute } from "./signin.route";
import { ApiError } from "@/lib";
import { getUser, type UserType } from "@/utils/getUser";
import { envs, statusCode200, statusCode401 } from "@/config";
import { ErrorCodeEnums } from "@/features";
import type { ClientErrorStatusCode } from "hono/utils/http-status";
import { checkHash } from "@/utils/hashRelatedHelper";
import { successResponse } from "@/utils/responseStructure";
import { setCookie } from "hono/cookie";
import { signToken } from "@/utils/jwtHelper";

const isProd = envs.NODE_ENV === "production";

const baseCookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: "Strict" as const,
};
/* oxlint-disable id-length */

const omit = function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const keysToRemove = new Set<PropertyKey>(keys);
  return Object.fromEntries(Object.entries(obj).filter(([key]) => !keysToRemove.has(key))) as Omit<
    T,
    K
  >;
};

// 1. Validate user credentials
const validateCredentials = async (email: string, password: string): Promise<UserType> => {
  const user = await getUser({
    key: { email },
    keyIndicator: "email",
  });

  if (!user) {
    throw new ApiError({
      code: ErrorCodeEnums.INVALID_CREDENTIAL,
      statusCode: statusCode401 as ClientErrorStatusCode,
      message: "Invalid email or password",
    });
  }

  const passwordMatch = checkHash({
    raw: password,
    hash: user.passwordHash,
  });

  if (!passwordMatch) {
    throw new ApiError({
      code: ErrorCodeEnums.INVALID_CREDENTIAL,
      statusCode: statusCode401 as ClientErrorStatusCode,
      message: "Invalid email or password",
    });
  }

  return user;
};

// 2. Generate access token
export const generateAccessToken = async (userId: string): Promise<string> =>
  await signToken({ userId, secret: envs.JWT_ACCESS_SECRET, type: "access", expiresIn: "15m" });
export const generateRefreshToken = async (userId: string): Promise<string> =>
  await signToken({ userId, secret: envs.JWT_ACCESS_SECRET, type: "refresh", expiresIn: "7d" });

// 3. Sign-in controller
export const signInController: RouteHandler<typeof signInRoute> = async (context) => {
  const { email, password } = context.req.valid("json");

  const user = await validateCredentials(email, password);

  const accessToken = await generateAccessToken(user.userId);
  const refreshToken = await generateRefreshToken(user.userId);
  // oxlint-disable no-magic-numbers
  setCookie(context, "access_token", accessToken, {
    ...baseCookieOptions,
    maxAge: 60 * 15,
    ...(isProd && { prefix: "host" as const }),
  });

  setCookie(context, "refresh_token", refreshToken, {
    ...baseCookieOptions,
    maxAge: 60 * 60 * 24 * 7,
    ...(isProd && { prefix: "secure" as const }),
  });

  const safeUser = omit(user, ["passwordHash", "createdAt", "updatedAt"]);

  return context.json(
    successResponse({
      message: "Signin Successful !!!",
      data: {
        success: true,
        message: "Signin successful",
        user: safeUser,
      },
    }),
    statusCode200
  );
};
