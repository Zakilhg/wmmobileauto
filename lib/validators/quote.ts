import { z } from "zod";

const text = (min: number, max: number, message: string) =>
  z
    .string()
    .trim()
    .min(min, message)
    .max(max, `Please keep this under ${max} characters.`);

export const quoteSchema = z.object({
  fullName: text(2, 80, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .max(30, "That phone number looks too long.")
    .refine((value) => value.replace(/\D/g, "").length >= 10, "Enter a 10-digit phone number."),
  email: z
    .string()
    .trim()
    .max(120)
    .email("Enter a valid email.")
    .optional()
    .or(z.literal("")),
  serviceType: z.enum(["mechanic", "tint"]),
  vehicle: text(2, 80, "Year, make and model helps us quote accurately."),
  location: text(2, 120, "Where is the vehicle?"),
  details: text(5, 2000, "A short description helps us prepare."),
  preferredTime: z.string().trim().max(120).optional().or(z.literal("")),
  honeypot: z.string().max(200).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
