import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import bookRoutes from "./routes/bookRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/itemsdb";
const mongooseOptions = {
  serverSelectionTimeoutMS: 30000,
  family: 4,
};

let serverStarted = false;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  if (req.path === "/" || req.path === "/health") {
    return next();
  }

  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: "Database connection is unavailable. Check MONGO_URI or start MongoDB locally.",
    });
  }

  return next();
});

app.get("/", (req, res) => {
  res.json({
    message: "Book Manager API is running...",
    databaseReady: mongoose.connection.readyState === 1,
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    databaseReady: mongoose.connection.readyState === 1,
  });
});

app.use("/api/books", bookRoutes);

const startServer = () => {
  if (serverStarted) {
    return;
  }

  serverStarted = true;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

mongoose
  .connect(MONGO_URI, mongooseOptions)
  .then(() => {
    console.log("MongoDB connected");
    startServer();
  })
  .catch((error) => {
    console.error("Database connection error:", error.message);
    startServer();
  });
