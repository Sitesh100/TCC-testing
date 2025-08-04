import { z } from "zod";

export const formSchema = z.object({
  first_name: z
    .string()
    .min(2, {
      message: "First name must be at least 2 characters.",
    })
    .regex(/^[a-zA-Z\s]+$/, {
      message: "First name must contain only letters and spaces.",
    }),
  last_name: z
    .string()
    .min(2, {
      message: "Last name must be at least 2 characters.",
    })
    .regex(/^[a-zA-Z\s]+$/, {
      message: "Last name must contain only letters and spaces.",
    }),
  job_title: z
    .string()
    .min(2, {
      message: "Job title is required.",
    })
    .regex(/^[a-zA-Z\s]+$/, {
      message: "Job title must contain only letters and spaces.",
    }),
  company_name: z.string().min(2, {
    message: "Company name is required.",
  }),
  number_of_employee: z
    .string()
    .regex(/^\d+$/, { message: "Number of employees must be a number." }),
  work_email: z.string().email({ message: "Invalid email address." }),
  mobile_number: z
    .string()
    .min(10, { message: "Mobile number must be at least 10 digits." })
    .max(15, { message: "Mobile number can't be longer than 15 digits." })
    .regex(/^\+?\d+$/, {
      message:
        "Mobile number must contain only digits, optionally starting with '+'.",
    }),
});