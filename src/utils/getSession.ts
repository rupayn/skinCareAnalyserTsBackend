import { Session } from "@/db/models/session";
import { logger } from "@/lib";
interface sessionType {
  userId: string;
  sessionId: string;
  refreshTokenHash: string;
  userAgent?: string | undefined;
  ipAddress?: string | undefined;
  createdAt?: string | undefined;
  updatedAt?: string | undefined;
}
export const getSession = async ({
  userId,
  sessionId,
}: {
  userId: string;
  sessionId?: string;
}): Promise<sessionType | null> => {
  try {
    if (sessionId) {
      const session = await Session.get({
        sessionId,
      }).go();
      return session.data ?? null;
    }
    const session = await Session.query
      .byUser({
        userId,
      })
      .go();
    // oxlint-disable no-magic-numbers
    return session.data[0] ?? null;
  } catch (error) {
    logger.error(error);
    return null;
  }
};
