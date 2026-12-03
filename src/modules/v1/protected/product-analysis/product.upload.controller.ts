import type { RouteHandler } from "@hono/zod-openapi";
import type { productContextUploadRoute } from "./product.upload.route";
import type { Context } from "hono";
import { statusCode200, statusCode500 } from "@/config";
import { successResponse } from "@/utils/responseStructure";
import { ApiError } from "@/lib";
import { saveFileToFolder } from "@/utils/storeFiletemp";
export const productUploadController: RouteHandler<typeof productContextUploadRoute> = async (
  context: Context
) => {
  const body = await context.req.parseBody();
  const { file } = body;
  if (!(file instanceof File)) {
    throw new ApiError({
      statusCode: statusCode500,
      code: "VALIDATION_ERROR",
      message: "file come in string",
    });
  }
  await saveFileToFolder({ file, folderPath: "./temp" });
  return context.json(
    successResponse({
      message: "done",
      data: {
        message: "context upload successful",
      },
    }),
    statusCode200
  );
};
