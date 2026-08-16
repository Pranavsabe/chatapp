import type { Request, Response } from "express";
import { requestOtpSchema, verifyOtpSchema } from "./auth.validation";
import { requestOtp, verifyOtpAndLogin } from "./auth.service";

export async function requestOtpHandler(req: Request, res: Response) {
  const parsed = requestOtpSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten().fieldErrors });
  }

  try {
    await requestOtp(parsed.data.email);
    res.json({ message: "OTP sent to your email." });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
}

export async function verifyOtpHandler(req: Request, res: Response) {
  const parsed = verifyOtpSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten().fieldErrors });
  }

  try {
    const { user, accessToken, refreshToken } = await verifyOtpAndLogin(
      parsed.data.email,
      parsed.data.code
    );
    res.json({ user, accessToken, refreshToken });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
}