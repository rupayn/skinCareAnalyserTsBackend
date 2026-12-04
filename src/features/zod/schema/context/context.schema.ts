import { z } from "@/features";
const productContextDataSchema = z.object({
  message: z.string(),
});
export const productContextResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().meta({ examples: ["done"] }),
  data: productContextDataSchema,
});
