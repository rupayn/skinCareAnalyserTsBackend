import type { RouteHandler } from "@hono/zod-openapi";
import type { singUpRoute } from "./signup.route";
import type { Context } from "hono";
import { UserService } from "@/db/service/userService";
import { ApiError, logger } from "@/lib";
import { envs, statusCode200, statusCode409 } from "@/config";
import { ErrorCodeEnums } from "@/features";
import { successResponse } from "@/utils/responseStructure";
import { getHash } from "@/utils/hashRelatedHelper";
import { generateId } from "@/config/randomid";
import { setCookie } from "hono/cookie";
import { generateAccessToken, generateRefreshToken } from "./signin.controller";
import { getIpAddress, getUserAgent } from "@/utils/getIp";
import { stringValueSetRedis } from "@/lib/radis/redis";
interface functionArgs {
  name: string;
  email: string;
  phoneNumber?: string;
  passwordHash: string;
}
interface TransactionResult {
  canceled: boolean;
}

const isProd = envs.NODE_ENV === "production";

const baseCookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: "Strict" as const,
};

const transactionFunction = (
  data: functionArgs,
  {
    userId,
    ipAddress,
    refreshTokenHash,
    userAgent,
  }: { userId: string; refreshTokenHash: string; userAgent: string; ipAddress: string }
): Promise<TransactionResult> =>
  UserService.transaction
    .write(({ user, emailReservation, session }) => [
      user
        .create({
          ...data,
          emailVerified: false,
          userId,
        })
        .commit(),
      emailReservation
        .create({
          email: data.email,
          userId,
        })
        .commit(),
      session
        .create({
          userId,
          ipAddress,
          userAgent,
          refreshTokenHash,
        })
        .commit(),
    ])
    .go();

const setDataInRedis = async <Template>(
  key: string,
  data: Template,
  ex?: number
): Promise<void> => {
  try {
    const stData = JSON.stringify(data);
    await stringValueSetRedis({ key, value: stData, arg: ex ? { ex } : undefined });
  } catch (error) {
    logger.error({ err: error }, "Redis connection failed");
    throw error;
  }
};

const registerUser = async function registerUser(
  data: functionArgs,
  context: Context
): Promise<{
  userId: string;
  email: string;
  phoneNumber?: string;
  emailVerified: boolean;
  name: string;
  role: string;
  accessToken: string;
  refreshToken: string;
}> {
  const userId = generateId();
  const refreshToken = await generateRefreshToken(userId);
  const refreshTokenHash = getHash(refreshToken);
  const ipAddress = getIpAddress(context);
  const userAgent = getUserAgent(context);
  const result = await transactionFunction(data, {
    userId,
    refreshTokenHash,
    userAgent,
    ipAddress,
  });
  // oxlint-disable no-magic-numbers
  if (result.canceled) {
    throw new ApiError({
      statusCode: statusCode409,
      message: "User Already Exists!!! ",
      code: ErrorCodeEnums.ALREADY_EXISTS,
    });
  }
  await setDataInRedis(
    `SESSION:#${userId}`,
    { userId, refreshTokenHash, ipAddress, userAgent },
    60 * 10
  );
  return {
    userId,
    email: data.email,
    phoneNumber: data.phoneNumber,
    name: data.name,
    emailVerified: false,
    role: "user",
    accessToken: await generateAccessToken(userId),
    refreshToken,
  };
};

export const signUpController: RouteHandler<typeof singUpRoute> = async (context: Context) => {
  const body = await context.req.json();
  const passwordHash = getHash(body.password);
  const { accessToken, refreshToken, ...user } = await registerUser(
    {
      ...body,
      passwordHash,
    },
    context
  );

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
  return context.json(
    successResponse({
      message: "Account created ",
      data: {
        success: true,
        message: "Signin successful",
        user,
      },
    }),
    statusCode200
  );
};
