import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { isDatabaseConnected } from "./config/db.js";
import {
  hasFirebaseAdminCredentials,
  isFirebaseAdminConfigured,
} from "./config/firebaseAdmin.js";
import { isEmailVerificationConfigured } from "./services/emailVerification.js";
import { errorHandler, notFoundHandler } from "./middleware/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);
app.use(express.json({ limit: "20kb" }));

if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    services: {
      database: isDatabaseConnected() ? "connected" : "not connected",
      firebaseAdmin: isFirebaseAdminConfigured
        ? "configured"
        : "not configured",
      firebaseCredentials: hasFirebaseAdminCredentials
        ? "service account ready"
        : "token verification only",
      jwt: isFirebaseAdminConfigured
        ? "Firebase ID token verification ready"
        : "not configured",
      emailVerification: isEmailVerificationConfigured
        ? "six-digit email codes ready"
        : "SMTP not configured",
    },
  });
});

app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
