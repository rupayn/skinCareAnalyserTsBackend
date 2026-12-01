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
import { generateAccessToken } from "./signin.controller";

const registerUser = async (data: {
  name: string;
  email: string;
  phoneNumber?: string;
  passwordHash: string;
}): Promise<{
  userId: string;
  email: string;
  phoneNumber?: string;
  emailVerified: boolean;
  name: string;
}> => {
  const userId = generateId();
  const result = await UserService.transaction
    .write(({ user, emailReservation }) => [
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
    ])
    .go();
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
  };
};

export const signUpController: RouteHandler<typeof singUpRoute> = async (context: Context) => {
  const body = await context.req.json();
  const passwordHash = getHash(body.password);
  const user = await registerUser({ ...body, passwordHash });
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
