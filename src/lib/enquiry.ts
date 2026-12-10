import { z } from "zod";
import { SERVICE_OPTIONS } from "./site";

export const enquirySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(120),
  company_name: z.string().trim().max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{6,18}$/, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email").max(200)]),
  service: z.enum(SERVICE_OPTIONS, { message: "Please choose a service" }),
  message: z.string().trim().min(5, "Please describe your requirement").max(3000),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
