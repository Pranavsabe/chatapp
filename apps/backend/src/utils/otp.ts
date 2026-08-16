import bcrypt from "bcryptjs";
import crypto from "crypto";

export function generateOtp(): string {
  // 6-digit numeric code
  return crypto.randomInt(100000, 999999).toString();
}

export async function hashOtp(code: string): Promise<string> {
  return bcrypt.hash(code, 10);
}

export async function verifyOtp(code: string, hash: string): Promise<boolean> {
  return bcrypt.compare(code, hash);
}