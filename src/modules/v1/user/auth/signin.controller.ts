import type { RouteHandler } from "@hono/zod-openapi";
import type { signInRoute } from "./signin.route";
import { ApiError } from "@/lib";
import { getUser } from "@/utils/getUser";
import { statusCode200, statusCode401 } from "@/config";
import { ErrorCodeEnums } from "@/features";
import type { ClientErrorStatusCode } from "hono/utils/http-status";
import { checkHash } from "@/utils/password";
import { successResponse } from "@/utils/responseStructure";

/* oxlint-disable id-length */

const omit = function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const keysToRemove = new Set<PropertyKey>(keys);
  return Object.fromEntries(Object.entries(obj).filter(([key]) => !keysToRemove.has(key))) as Omit<
    T,
    K
  >;
};

export const signInController: RouteHandler<typeof signInRoute> = async (context) => {
  const { email, password } = context.req.valid("json");

  const user = await getUser({ email });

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
  const safeUser: {
    email: string;
    name: string;
    emailVerified: boolean;
    userId: string;
  } = omit(user, ["passwordHash", "createdAt", "updatedAt"]);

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
