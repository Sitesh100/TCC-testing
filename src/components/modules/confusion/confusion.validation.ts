import { z } from "zod";

export const confusionFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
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
  problem: z
    .string()
    .min(10, "Problem description must be at least 10 characters")
    .max(500, "Problem description must be less than 500 characters"),
});

export type ConfusionFormValues = z.infer<typeof confusionFormSchema>;
