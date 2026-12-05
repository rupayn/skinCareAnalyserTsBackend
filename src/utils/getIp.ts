import type { Context } from "hono";
import { getConnInfo } from "@hono/node-server/conninfo";

export const getIpAddress = (context: Context): string =>
  // oxlint-disable no-magic-numbers
  context.req.header("cf-connecting-ip") ||
  context.req.header("x-forwarded-for")?.split(",")[0].trim() ||
  context.req.header("x-real-ip") ||
  getConnInfo(context).remote.address ||
  "0.0.0.0";
// Fallback to satisfy the `string` return type (or change return type to `string | undefined`)
export const getUserAgent = (context: Context): string =>
  context.req.header("user-agent") || "Unknown";
