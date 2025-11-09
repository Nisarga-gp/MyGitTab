import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/chat-with-data", async (req, res) => {
  try {
    const { question } = req.body;

    // Send question to your Python FastAPI (Vanna AI) service
    const vannaResponse = await axios.post("http://localhost:8000/query", { question });

    // Return Vanna AI’s response to the frontend
    res.json(vannaResponse.data);
  } catch (error: any) {
    console.error("Error communicating with Vanna AI:", error.message);
    res.status(500).json({ error: "Failed to connect to Vanna AI service" });
  }
});

export default router;
