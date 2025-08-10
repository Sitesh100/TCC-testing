import { z } from "zod";

export const formSchema = z.object({
  numberOfSessions: z.string().min(1, "Number of sessions is required"),
  type: z.enum(["online", "offline"]),
  date: z.date({
    required_error: "Date is required",
  }),
  timeSlot: z.string().min(1, "Time slot is required"),
  yourName: z.string().min(1, "Name is required"),
  mobile: z.string().refine(
    (val) => {
      if (val.startsWith("+88")) {
        return /^\+88\d{11}$/.test(val); // +88 plus exactly 11 digits
      }
      return /^\d{11}$/.test(val); // exactly 11 digits without +88
    },
    {
      message:
        "Mobile must be either +88 followed by 11 digits, or exactly 11 digits without +88.",
    }
  ),
  district: z.string().min(1, "District is required"),
  age: z.string().min(1, "Age is required"),
  gender: z.string().min(1, "Gender is required"),
  profession: z.string().optional(),
  institution: z.string().optional(),
  email: z.string().email("Invalid email").or(z.literal("")).optional(),
  service: z.string().min(1, "Service is required"),
  providerName: z.string().optional(),
  feePerSession: z.string(),
  promoCode: z.string().optional(),
});

export type ConfirmBookFormValues = z.infer<typeof formSchema>;
