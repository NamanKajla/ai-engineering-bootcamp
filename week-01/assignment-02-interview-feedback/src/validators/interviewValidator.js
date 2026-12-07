import { z } from "zod";

export const EvaluateRequestSchema = z.object({
  topic: z
    .string({ required_error: "topic is required" })
    .trim()
    .min(1, "topic cannot be blank"),
  difficulty: z
    .string({ required_error: "difficulty is required" })
    .trim()
    .min(1, "difficulty cannot be blank"),
  question: z
    .string({ required_error: "question is required" })
    .trim()
    .min(1, "question cannot be blank"),
  candidateAnswer: z
    .string({ required_error: "candidateAnswer is required" })
    .trim()
    .min(1, "candidateAnswer cannot be blank"),
  referenceAnswer: z
    .string()
    .trim()
    .optional(),
});
