import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chat";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", chatRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Start server
app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
