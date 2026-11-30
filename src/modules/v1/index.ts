import { OpenAPIHono } from "@hono/zod-openapi";
import { healthRoute } from "./health/health.route";
import { healthController } from "./health/health.controller";
import { signInController } from "./user";
import { signInRoute } from "./user/auth/signin.route";

const v1_router = new OpenAPIHono();
v1_router.openapi(healthRoute, healthController);
v1_router.openapi(signInRoute, signInController);
export default v1_router;
