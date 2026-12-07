import "dotenv/config";
import express from "express";
import { SupportRequestSchema } from "./validators/supportValidator.js";
import { generateSupportReply } from "./services/geminiService.js";

const app = express();
app.use(express.json());

app.post("/support/reply", async (req, res) => {
  // 1. Validate inputs -> HTTP 400
  const parsed = SupportRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request payload",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  try {
    // 2. Call Gemini
    const replyText = await generateSupportReply(parsed.data);

    // 3. Check for empty response -> HTTP 502
    if (!replyText || !replyText.trim()) {
      return res.status(502).json({
        error: "Upstream AI returned an empty response.",
      });
    }

    // 4. Return exact JSON contract -> HTTP 200
    return res.status(200).json({
      response: replyText.trim(),
    });
  } catch (err) {
    console.error("[Gemini Error]:", err.message);
    return res.status(502).json({
      error: "Failed to communicate with AI provider.",
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});