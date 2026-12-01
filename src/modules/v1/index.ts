import { OpenAPIHono } from "@hono/zod-openapi";
import {
  healthRoute,
  healthController,
  signInController,
  signUpController,
  signInRoute,
  singUpRoute,
} from "./public";
import { authMiddleware } from "@/middleware/authJwt.middleware";
import { getUserDetailsController, getUserDetailsRoute } from "./protected";

const v1_router = new OpenAPIHono();
v1_router.openapi(healthRoute, healthController);
v1_router.openapi(signInRoute, signInController);
v1_router.openapi(singUpRoute, signUpController);

// Protected routes
const protectedRouter = new OpenAPIHono();

protectedRouter.use(authMiddleware);
protectedRouter.openapi(getUserDetailsRoute, getUserDetailsController);
// Mount protected routes
v1_router.route("/", protectedRouter);

export default v1_router;
