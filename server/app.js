import express from "express";
import cors from "cors";
import helmet from "helmet";
import validatorRoutes from "./routes/validatorRoutes.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import {
  notFoundHandler,
  errorHandler
} from "./middleware/errorMiddleware.js";

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(helmet());

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Origin not allowed by CORS."));
  }
}));

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "CIN Checker API is running.",
    timestamp: new Date().toISOString()
  });
});

app.use("/api", apiLimiter, validatorRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
