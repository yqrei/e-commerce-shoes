// @ts-nocheck
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./config/db";

import adminRoutes from "./routes/admin.routes";
import cartRoutes from "./routes/cart.routes";
import authRoutes from "./routes/auth.routes";

console.log("🔥🔥 THIS SERVER FILE IS RUNNING 🔥🔥");

const app = express();
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// ROUTES
app.use("/api/admin", adminRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
