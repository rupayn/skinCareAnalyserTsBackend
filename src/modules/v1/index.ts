import { OpenAPIHono } from "@hono/zod-openapi";
import {
  healthRoute,
  healthController,
  signInController,
  signUpController,
  signInRoute,
  singUpRoute,
} from "./public";
import { userDetailsController, userDetailsRoute } from "./protected";

const v1_router = new OpenAPIHono();
v1_router.openapi(healthRoute, healthController);
v1_router.openapi(signInRoute, signInController);
v1_router.openapi(singUpRoute, signUpController);
v1_router.openapi(userDetailsRoute, userDetailsController);

export default v1_router;
