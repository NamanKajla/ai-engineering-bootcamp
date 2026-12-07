import "dotenv/config";
import express from "express";
import { EvaluateRequestSchema } from "./validators/interviewValidator.js";
import { evaluateInterviewAnswer } from "./services/evaluatorService.js";

const app = express();
app.use(express.json());

app.post("/interview/evaluate", async (req, res) => {
  const parsed = EvaluateRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request payload",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  try {
    const feedbackText = await evaluateInterviewAnswer(parsed.data);

    if (!feedbackText || !feedbackText.trim()) {
      return res.status(502).json({
        error: "Upstream AI provider returned an empty response.",
      });
    }

    return res.status(200).json({
      response: feedbackText.trim(),
    });
  } catch (err) {
    console.error("[LangChain Evaluation Error]:", err.message);
    return res.status(502).json({
      error: "Failed to evaluate interview answer.",
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Interview Feedback API running on http://localhost:${PORT}`);
});
