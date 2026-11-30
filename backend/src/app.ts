import cors from "cors";
import express from "express";
import { type MemberRepository, defaultMemberRepository } from "./repositories/member-repository.js";
import { createMembersRouter } from "./routes/members.js";

export function createApp(repository: MemberRepository = defaultMemberRepository) {
  const app = express();
  const corsOrigin = process.env.CORS_ORIGIN ?? "*";

  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok", service: "ai-thuc-chien-backend" });
  });

  app.use("/api", createMembersRouter(repository));

  return app;
}
