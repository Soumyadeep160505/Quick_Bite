// backend/app.js

import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import orderRoutes from "./routes/orderRoutes.js"; // ✅ unified order + checkout

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

// ✅ Correct Routes
app.use("/api/users", userRoutes);
app.use("/api/order", orderRoutes);   // ✅ MUST match frontend

export default app;
