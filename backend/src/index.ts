import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

console.log("ENV CHECK:", {
  port: process.env.PORT,
  hasDb: Boolean(process.env.DATABASE_URL),
  hasJwt: Boolean(process.env.JWT_SECRET),
});

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "ImmuniCare API" });
});

app.listen(PORT, () => {
  console.log(`ImmuniCare backend running on http://localhost:${PORT}`);
});