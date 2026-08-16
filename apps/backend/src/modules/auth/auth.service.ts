import { prisma } from "@/config/prisma";
import { generateOtp, hashOtp, verifyOtp } from "@/utils/otp";
import { signAccessToken, signRefreshToken } from "@/utils/jwt";
import { sendOtpEmail } from "@/services/email.service";

const OTP_EXPIRY_MINUTES = 10;
const MAX_REQUESTS_PER_WINDOW = 3;
const RATE_LIMIT_WINDOW_MINUTES = 10;

export async function requestOtp(email: string) {
  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000);
  const recentCount = await prisma.otpRequest.count({
    where: { identifier: email, createdAt: { gte: windowStart } },
  });

  if (recentCount >= MAX_REQUESTS_PER_WINDOW) {
    throw new Error("Too many OTP requests. Please try again later.");
  }

  const code = generateOtp();
  const codeHash = await hashOtp(code);
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

  await prisma.otpRequest.create({
    data: { identifier: email, codeHash, expiresAt },
  });

  await sendOtpEmail(email, code);
}

export async function verifyOtpAndLogin(email: string, code: string) {
  const otpRequest = await prisma.otpRequest.findFirst({
    where: { identifier: email, consumed: false, expiresAt: { gte: new Date() } },
    orderBy: { createdAt: "desc" },
  });

  if (!otpRequest) {
    throw new Error("No valid OTP found. Please request a new one.");
  }

  const isValid = await verifyOtp(code, otpRequest.codeHash);
  if (!isValid) {
    throw new Error("Incorrect code. Please try again.");
  }

  await prisma.otpRequest.update({
    where: { id: otpRequest.id },
    data: { consumed: true },
  });

  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({ data: { email } });
  }

  const accessToken = signAccessToken({ userId: user.id });
  const refreshToken = signRefreshToken({ userId: user.id });

  return { user, accessToken, refreshToken };
}