import { redis } from "@/index";

// ========================
// STRING
// ========================

export const stringValueSetRedis = ({
  key,
  value,
  arg,
}: {
  key: string;
  value: string;
  arg?: {
    ex: number;
  };
}): Promise<string | null> => redis.set(key, value, arg);

export const stringValueGetRedis = ({ key }: { key: string }): Promise<string | null> =>
  redis.get<string>(key);

export const stringValueDeleteRedis = ({ key }: { key: string }): Promise<number> => redis.del(key);

export const stringValueIncrementRedis = ({ key }: { key: string }): Promise<number> =>
  redis.incr(key);

export const stringValueDecrementRedis = ({ key }: { key: string }): Promise<number> =>
  redis.decr(key);

// ========================
// SORTED SET
// ========================

export const sortedSetAddRedis = ({
  key,
  score,
  member,
}: {
  key: string;
  score: number;
  member: string;
}): Promise<number | null> => redis.zadd(key, { score, member });

// oxlint-disable no-magic-numbers
export const sortedSetGetRedis = ({
  key,
  start = 0,
  end = 100,
}: {
  key: string;
  start?: number;
  end?: number;
}): Promise<string[]> => redis.zrange(key, start, end);

export const sortedSetRemoveRedis = ({
  key,
  member,
}: {
  key: string;
  member: string;
}): Promise<number> => redis.zrem(key, member);

// ========================
// LIST
// ========================

export const listPushRedis = ({ key, value }: { key: string; value: string }): Promise<number> =>
  redis.lpush(key, value);

// oxlint-disable no-magic-numbers
export const listGetRedis = ({
  key,
  start = 0,
  end = 100,
}: {
  key: string;
  start?: number;
  end?: number;
}): Promise<string[]> => redis.lrange(key, start, end);

export const listPopRedis = ({ key }: { key: string }): Promise<string | null> => redis.lpop(key);

export const listRemoveRedis = ({
  key,
  count,
  value,
}: {
  key: string;
  count: number;
  value: string;
}): Promise<number> => redis.lrem(key, count, value);

// ========================
// HASH
// ========================

export const hashSetRedis = ({
  key,
  value,
}: {
  key: string;
  value: Record<string, string | number>;
}): Promise<number> => redis.hset(key, value);

export const hashGetRedis = ({
  key,
  field,
}: {
  key: string;
  field: string;
}): Promise<string | null> => redis.hget(key, field);

export const hashGetAllRedis = ({ key }: { key: string }): Promise<Record<string, string> | null> =>
  redis.hgetall(key);

export const hashDeleteRedis = ({ key, field }: { key: string; field: string }): Promise<number> =>
  redis.hdel(key, field);

// ========================
// SET
// ========================

export const setAddRedis = ({ key, value }: { key: string; value: string }): Promise<number> =>
  redis.sadd(key, value);

export const setGetRedis = ({ key }: { key: string }): Promise<string[]> => redis.smembers(key);

// oxlint-disable no-magic-numbers
export const setPopRedis = ({
  key,
  count = 1,
}: {
  key: string;
  count?: number;
}): Promise<string | string[] | null> => redis.spop(key, count);

export const setRemoveRedis = ({ key, value }: { key: string; value: string }): Promise<number> =>
  redis.srem(key, value);

export const setIsMemberRedis = ({ key, value }: { key: string; value: string }): Promise<number> =>
  redis.sismember(key, value);

// ========================
// COMMON
// ========================

export const redisExistsRedis = ({ key }: { key: string }): Promise<number> => redis.exists(key);

export const redisExpireRedis = ({
  key,
  seconds,
}: {
  key: string;
  seconds: number;
}): Promise<number> => redis.expire(key, seconds);

export const redisDeleteRedis = ({ key }: { key: string }): Promise<number> => redis.del(key);
