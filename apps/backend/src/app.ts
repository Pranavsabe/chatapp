import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "@/config/env";
import { healthRouter } from "@/routes/health.routes";
import { authRouter } from "@/modules/auth/auth.routes";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN }));
  app.use(express.json({ limit: "5mb" })); // generous-ish for base64 media edge cases later

  app.use("/health", healthRouter);
  app.use("/auth", authRouter);

  // Future route mounts, added module by module:
  // app.use("/auth", authRouter);          // Module 2
  // app.use("/users", userRouter);         // Module 3
  // app.use("/chats", chatRouter);         // Module 4
  // app.use("/calls", callRouter);         // Module 6
  // app.use("/status", statusRouter);      // Module 7
  // app.use("/ai", aiChatRouter);          // Module 8

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  return app;
}
