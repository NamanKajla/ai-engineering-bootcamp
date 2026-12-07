import { z } from "zod";
import { ALLOWED_TONES } from "../config/policies.js";

export const SupportRequestSchema = z.object({
  customerName: z
    .string({ required_error: "customerName is required" })
    .trim()
    .min(1, "customerName cannot be blank"),
  complaint: z
    .string({ required_error: "complaint is required" })
    .trim()
    .min(1, "complaint cannot be blank"),
  tone: z
    .string({ required_error: "tone is required" })
    .trim()
    .toLowerCase()
    .refine((val) => ALLOWED_TONES.includes(val), {
      message: `tone must be one of: ${ALLOWED_TONES.join(", ")}`,
    }),
});