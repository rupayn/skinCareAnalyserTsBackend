import { z } from "@/features";

// Sign-in request schema
export const sinInRequestSchema = z.object({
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
  phoneNumber: z.string().optional(),
  emailVerified: z.boolean(),
});

// Data response schema
const signInDataSchema = z.object({
  success: z.boolean().meta({ examples: [true] }),
  message: z.string().meta({ examples: ["Server is OK"] }),
  user: userResponseSchema,
});

// Sign-in response schema
export const signInResponseSchema = z.object({
  success: z.boolean().meta({ examples: [true] }),
  message: z.string().meta({ examples: ["Signin successful"] }),
  data: signInDataSchema,
});

export const SignUpRequestSchema = z.object({
  name: z
    .string()
    // oxlint-disable-next-line no-magic-numbers
    .min(5)
    // oxlint-disable-next-line no-magic-numbers
    .max(100)
    .meta({
      examples: ["John Doe"],
    }),
  email: z
    .string()
    .meta({ examples: ["abcd@abc.com"] })
    .trim()
    // oxlint-disable-next-line no-magic-numbers
    .max(254)
    // oxlint-disable-next-line no-magic-numbers
    .min(5),
  password: z
    .string()
    // oxlint-disable-next-line no-magic-numbers
    .min(8, { message: "Password must be at least 8 characters" })
    // oxlint-disable-next-line no-magic-numbers
    .max(72, { message: "Password must be at most 72 characters" })
    .regex(/[a-z]/u, { message: "Password must contain a lowercase letter" })
    .regex(/[A-Z]/u, { message: "Password must contain an uppercase letter" })
    .regex(/[0-9]/u, { message: "Password must contain a number" })
    .meta({ examples: ["Password@1234"] }),
  phoneNumber: z
    .string()
    // oxlint-disable no-magic-numbers
    .length(10, "Phone number must be exactly 10 digits")
    .optional()
    .meta({
      examples: ["1234567890"],
    }),
});

const signOutData = z.object({
  success: z.boolean(),
  message: z.string(),
});
export const SignOutResponseSchema = z.object({
  success: z.boolean().meta({ examples: [true] }),
  message: z.string().meta({ examples: ["Signout successful"] }),
  data: signOutData,
});
