import { User } from "@/db/models";
import { logger } from "@/lib";

export interface UserType {
  email: string;
  userId: string;
  name: string;
  phoneNumber?: string;
  passwordHash: string;
  emailVerified: boolean;
  role: string;
  createdAt?: string;
  updatedAt?: string;
}

type GetUserParams =
  | { key: { email: string }; keyIndicator: "email" }
  | { key: { userId: string }; keyIndicator: "id" };

export const getUser = async ({ key, keyIndicator }: GetUserParams): Promise<UserType | null> => {
  try {
    if (keyIndicator === "email") {
      const result = await User.query
        .byEmail({
          email: key.email.trim().toLowerCase(),
        })
        .go();
      // oxlint-disable no-magic-numbers
      return result.data[0] ?? null;
    }

    const result = await User.get({
      userId: key.userId,
    }).go();

    return result.data ?? null;
  } catch (error) {
    logger.error(error);
    return null;
  }
};
