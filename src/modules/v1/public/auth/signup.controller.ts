import type { RouteHandler } from "@hono/zod-openapi";
import type { singUpRoute } from "./signup.route";
import type { Context } from "hono";
import { UserService } from "@/db/service/userService";
import { ApiError } from "@/lib";
import { statusCode200, statusCode409 } from "@/config";
import { ErrorCodeEnums } from "@/features";
import { successResponse } from "@/utils/responseStructure";
import { getHash } from "@/utils/hashRelatedHelper";
import { generateId } from "@/config/randomid";
import { setCookie } from "hono/cookie";
import { generateAccessToken, generateRefreshToken } from "./signin.controller";
import { getIpAddress } from "@/utils/getIp";
interface functionArgs {
  name: string;
  email: string;
  phoneNumber?: string;
  passwordHash: string;
  ipAddress: string;
  userAgent: string;
}
interface TransactionResult {
  canceled: boolean;
}
const transactionFunction = (
  data: functionArgs,
  userId: string,
  refreshTokenHash: string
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
          ipAddress: data.ipAddress,
          userAgent: data.userAgent,
          refreshTokenHash,
        })
        .commit(),
    ])
    .go();

const registerUser = async (
  data: functionArgs
): Promise<{
  userId: string;
  email: string;
  phoneNumber?: string;
  emailVerified: boolean;
  name: string;
  role: string;
}> => {
  const userId = generateId();
  const refreshTokenHash = getHash(await generateRefreshToken(userId));
  const result = await transactionFunction(data, userId, refreshTokenHash);
  if (result.canceled) {
    throw new ApiError({
      statusCode: statusCode409,
      message: "User Already Exists!!! ",
      code: ErrorCodeEnums.ALREADY_EXISTS,
    });
  }
  return {
    userId,
    email: data.email,
    phoneNumber: data.phoneNumber,
    name: data.name,
    emailVerified: false,
    role: "user",
  };
};

export const signUpController: RouteHandler<typeof singUpRoute> = async (context: Context) => {
  const body = await context.req.json();
  const passwordHash = getHash(body.password);
  const user = await registerUser({ ...body, passwordHash, ipAddress: getIpAddress(context) });
  const token = await generateAccessToken(user.userId);

  setCookie(context, "access_token", token);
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
