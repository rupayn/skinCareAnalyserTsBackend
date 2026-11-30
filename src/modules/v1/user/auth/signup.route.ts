import { createRoute } from "@hono/zod-openapi";

export const singUpRoute = createRoute({
  method: "post",
  path: "/signup",
  request: {},
  responses: {},
});
