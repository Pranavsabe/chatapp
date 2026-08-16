import { z } from "zod";

export const requestOtpSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

export const verifyOtpSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6, "Code must be 6 digits"),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});