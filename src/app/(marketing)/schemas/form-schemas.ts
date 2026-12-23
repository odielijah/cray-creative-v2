import { z } from "zod";

const email = z.email({
  error: (issue) =>
    issue.input === "" ? "Enter your email." : "Enter a valid email address.",
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name (at least 2 letters)."),
  email,
  message: z
    .string()
    .trim()
    .min(30, "Tell us a bit more (at least 30 characters)."),
});

export const waitlistSchema = z.object({ email });
