import { z } from "@/features";
export const getUserDetailsSchema = z.object({
  success: z.boolean().meta({ examples: [true] }),
  message: z.string().meta({ examples: ["Signin successful"] }),
  data: z.object({
    userId: z.string(),
  }),
});
