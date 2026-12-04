import { z } from "@/features";
// 50MB (safe since file bypasses Lambda)
// oxlint-disable no-magic-numbers
const MAX_SIZE = 50 * 1024 * 1024;
export const contextFileUploadSchema = z.object({
  // oxlint-disable no-magic-numbers
  file: z
    .instanceof(File)
    .refine((file) => file.size > 0, "File cannot be empty")
    .refine((file) => file.size <= MAX_SIZE, "Max file size is 5MB")
    .refine(
      (file) => file.type === "application/json" || file.name.toLowerCase().endsWith(".json"),
      "Only .json files are accepted"
    )
    .openapi({
      type: "string",
      format: "binary",
      description: "JSON file to upload",
    }),
});
