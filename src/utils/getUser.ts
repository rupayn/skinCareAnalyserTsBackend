import { User } from "@/db/models";
import { logger } from "@/lib";

interface userType {
  email: string;
  userId: string;
  name: string;
  passwordHash: string;
  emailVerified: boolean;
  createdAt?: string | undefined;
  updatedAt?: string | undefined;
}

export const getUser = async function getUser({
  email,
}: {
  email: string;
}): Promise<userType | null> {
  try {
    const result = await User.query.byEmail({ email }).go();
    /*  eslint-disable-next-line no-magic-numbers */
    return result.data[0];
  } catch (error) {
    logger.debug(error);
    return null;
  }
};
