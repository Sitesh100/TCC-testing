import { z } from "zod";

export const formSchema = z.object({
  numberOfSessions: z.string().min(1, "Number of sessions is required"),
  type: z.enum(["online", "offline"]),
  date: z.date({
    required_error: "Date is required",
  }),
  timeSlot: z.string().min(1, "Time slot is required"),
  yourName: z.string().min(1, "Name is required"),
  mobile: z.string().min(1, "Mobile number is required"),
  district: z.string().min(1, "District is required"),
  age: z.string().min(1, "Age is required"),
  gender: z.string().min(1, "Gender is required"),
  profession: z.string().optional(),
  institution: z.string().optional(),
  email: z.string().email("Invalid email").or(z.literal("")).optional(),
  service: z.string().min(1, "Service is required"),
  providerName: z.string().min(1, "Provider name is required"),
  feePerSession: z.string(),
  promoCode: z.string().optional(),
});

export type ConfirmBookFormValues = z.infer<typeof formSchema>;
