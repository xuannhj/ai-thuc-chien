import cors from "cors";
import express from "express";

export function createApp() {
  const app = express();
  const corsOrigin = process.env.CORS_ORIGIN ?? "*";

  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok", service: "ai-thuc-chien-backend" });
  });

  return app;
}
