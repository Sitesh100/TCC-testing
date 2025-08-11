import { z } from "zod";

export const formSchema = z.object({
  numberOfSessions: z.string().min(1, "Number of sessions is required"),
  type: z.enum(["online", "offline"]),
  date: z
    .date({
      required_error: "Date is required",
    })
    .refine(
      (val) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // remove time part
        return val > today; // must be strictly greater than today
      },
      {
        message: "Date must be in the future (tomorrow or later)",
      }
    ),
  timeSlot: z.string().min(1, "Time slot is required"),
  yourName: z.string().min(1, "Name is required"),
  mobile: z.string().refine(
    (val) => {
      if (val.startsWith("+88")) {
        return /^\+8801\d{9}$/.test(val); // +88 followed by 01 and 9 digits
      }
      return /^01\d{9}$/.test(val); // starts with 01 and total 11 digits
    },
    {
      message: "Mobile must be a valid Bangladeshi number",
    }
  ),
  district: z.string().min(1, "District is required"),
  age: z.string().min(1, "Age is required"),
  gender: z.string().min(1, "Gender is required"),
  profession: z.string().optional(),
  institution: z.string().optional(),
  email: z
    .string({
      required_error: "Email is required",
    })
    .email("Invalid email"),
  service: z.string().min(1, "Service is required"),
  providerName: z.string().optional(),
  feePerSession: z.string(),
  promoCode: z.string().optional(),
});

export type ConfirmBookFormValues = z.infer<typeof formSchema>;
