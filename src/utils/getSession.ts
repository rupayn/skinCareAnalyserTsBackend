import { Session } from "@/db/models/session";
import { logger } from "@/lib";
import { stringValueGetRedis } from "@/lib/radis/redis";

interface sessionType {
  userId: string;
  refreshTokenHash: string;
  userAgent?: string;
  ipAddress?: string;
}

const getCachedSession = (userId: string): Promise<sessionType | null> =>
  stringValueGetRedis({ key: `SESSION:#${userId}` }).then((element) =>
    element ? (JSON.parse(element) as sessionType) : null
  );

export const getSession = async ({
  userId,
  sessionId,
}: {
  userId: string;
  sessionId?: string;
}): Promise<sessionType | null> => {
  try {
    const cachedSession = await getCachedSession(userId);

    if (cachedSession) {
      logger.fatal("cashed");
      return cachedSession;
    }
    logger.fatal("New instance");

    const session = await (sessionId
      ? Session.get({ sessionId })
          .go()
          .then((result) => result.data)
      : Session.query
          .byUser({ userId })
          .go()
          // oxlint-disable-next-line no-magic-numbers
          .then((result) => result.data[0]));

    return session ?? null;
  } catch (error) {
    logger.error(error);
    return null;
  }
};
