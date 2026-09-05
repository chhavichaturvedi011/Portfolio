import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { connectDatabase } from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(express.json({ limit: "64kb" }));

const allowedOrigins = String(process.env.CORS_ORIGINS || "http://localhost:5173")
  .split(",")
  .map((x) => x.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(String(origin).replace(/\/$/, ""))) return callback(null, true);
      return callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-admin-key"],
  }),
);

app.get("/", (_req, res) => res.json({ success: true, service: "Chhavi Portfolio API" }));
app.get("/api/health", (_req, res) => res.json({ success: true, status: "ok" }));
app.use("/api/contact", contactRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/admin", adminRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  const message = process.env.NODE_ENV === "production" ? "Something went wrong." : err.message;
  res.status(500).json({ success: false, message });
});

const port = Number(process.env.PORT || 5000);
connectDatabase()
  .then(() => app.listen(port, () => console.log(`Portfolio API running on port ${port}`)))
  .catch((error) => {
    console.error("Startup failed:", error);
    process.exit(1);
  });
