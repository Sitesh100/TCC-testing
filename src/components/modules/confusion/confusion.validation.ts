import { z } from 'zod';

export const confusionFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  mobile: z.string()
    .min(1, "Phone number is required")
    .regex(/^[0-9]+$/, "Must be a valid phone number"),
  problem: z.string()
    .min(10, "Problem description must be at least 10 characters")
    .max(500, "Problem description must be less than 500 characters")
});

export type ConfusionFormValues = z.infer<typeof confusionFormSchema>;