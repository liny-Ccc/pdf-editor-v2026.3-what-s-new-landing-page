import { z } from "zod";

export const previewNotice =
  "Preview only: this form is not yet connected to Foxit's lead system. No request was submitted.";

export const pocSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name.").max(100),
  email: z.string().trim().email("Enter a valid work email.").max(255),
  jobTitle: z.string().trim().max(100),
  company: z.string().trim().min(1, "Enter your company.").max(150),
  country: z.string().trim().max(100),
  phone: z
    .string()
    .trim()
    .max(30, "Enter a phone number with at most 30 characters.")
    .regex(/^[0-9+()\-. ]*$/, "Use only numbers and + ( ) - . or spaces."),
  challenge: z.string().trim().max(2000),
});
