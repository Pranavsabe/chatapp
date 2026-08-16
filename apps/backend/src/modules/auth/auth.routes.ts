import { Router } from "express";
import { requestOtpHandler, verifyOtpHandler } from "./auth.controller";

export const authRouter = Router();

authRouter.post("/request-otp", requestOtpHandler);
authRouter.post("/verify-otp", verifyOtpHandler);