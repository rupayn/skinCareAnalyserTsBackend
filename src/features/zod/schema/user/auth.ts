import { z } from "@/features";

// Sign-in request schema
export const sinInRequest = z.object({
  email: z
    .email()
    .meta({ examples: ["abcd@abc.com"] })
    .trim()
    // eslint-disable-next-line no-magic-numbers
    .max(254)
    // eslint-disable-next-line no-magic-numbers
    .min(5),

  password: z
    .string()
    // eslint-disable-next-line no-magic-numbers
    .min(8, { message: "Password must be at least 8 characters" })
    // eslint-disable-next-line no-magic-numbers
    .max(72, { message: "Password must be at most 72 characters" })
    .regex(/[a-z]/u, { message: "Password must contain a lowercase letter" })
    .regex(/[A-Z]/u, { message: "Password must contain an uppercase letter" })
    .regex(/[0-9]/u, { message: "Password must contain a number" })
    .meta({ examples: ["Password@1234"] }),
});

// User response schema
const userResponseSchema = z.object({
  name: z.string(),
  email: z.email(),
  userId: z.string(),
  emailVerified: z.boolean(),
});

// Data response schema
const signInDataSchema = z.object({
  success: z.boolean().meta({ examples: [true] }),
  message: z.string().meta({ examples: ["Server is OK"] }),
  user: userResponseSchema,
});

// Sign-in response schema
export const signInResponse = z.object({
  success: z.boolean().meta({ examples: [true] }),
  message: z.string().meta({ examples: ["Health check"] }),
  data: signInDataSchema,
});
