// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import houseRoutes from "./routes/houseRoutes.js";

// Load environment variables
dotenv.config();

// Initialize express
const app = express();

// Middleware
app.use(express.json({ limit: "10mb" }));  // Allow base64 images
app.use(cors());

// Connect MongoDB
connectDB();

// Routes
app.use("/api/houses", houseRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Shreeji Pravesh Backend is Running...");
});

// Server listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✔ Backend server running on port ${PORT}`);
});
