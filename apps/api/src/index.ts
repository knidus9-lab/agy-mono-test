import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { router } from "./routes";
import { db } from "@repo/db";

import path from "path";
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(helmet({
  crossOriginResourcePolicy: false,
}));
app.use(express.json());
app.use(morgan("dev"));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date() });
});

// Main API routes
app.use("/api", router);

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong on the server!" });
});

// Try to verify DB connection on start
async function startServer() {
  try {
    await db.$connect();
    console.log("🚀 Database connected successfully.");
  } catch (error) {
    console.warn("⚠️ Database connection failed. Running with local memory fallbacks.");
  }

  app.listen(PORT, () => {
    console.log(`📡 Express API Server running on http://localhost:${PORT}`);
  });
}

startServer();
