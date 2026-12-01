import { sign, verify } from "hono/jwt";
import type { JWTPayload } from "hono/utils/jwt/types";

type TokenType = "access" | "refresh";
type ExpiresIn = "15m" | "7d";

const EXPIRATION_TIME: Record<ExpiresIn, number> = {
  // oxlint-disable-next-line no-magic-numbers
  "15m": 15 * 60,
  // oxlint-disable-next-line no-magic-numbers
  "7d": 7 * 24 * 60 * 60,
};

export const signToken = (data: {
  userId: string;
  secret: string;
  type: TokenType;
  expiresIn: ExpiresIn;
}): Promise<string> => {
  // oxlint-disable-next-line no-magic-numbers
  const now = Math.floor(Date.now() / 1000);

  const payload = {
    sub: data.userId,
    type: data.type,
    iat: now,
    exp: now + EXPIRATION_TIME[data.expiresIn],
  };

  return sign(payload, data.secret, "HS256");
};

export const verifyJwtToken = (token: string, secret: string): Promise<JWTPayload> =>
  verify(token, secret, "HS256");
