import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Basic test route (temporary – remove later if needed)
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Smart Ticketing System API is running 🚀",
  });
});

// Import routes
// Import routes (explicit extension for ESM NodeNext resolution)
import router from "./routes/routes";

// Mount routes
app.use("/", router);

// Port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
