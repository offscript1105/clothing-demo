import { z } from "zod";

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(100, "Keep your name under 100 characters"),
  phone: z
    .string()
    .trim()
    .max(20, "Enter a 10-digit mobile number")
    .refine(
      (v) => /^(?:\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")),
      "Enter a 10-digit mobile number",
    ),
  email: z.string().trim().max(255, "That email is too long").email("Enter a valid email address"),
  product: z.string().trim().min(1, "Choose a product").max(120),
  size: z.string().trim().min(1, "Choose a size").max(20),
  message: z
    .string()
    .trim()
    .min(5, "Tell us a little more")
    .max(1000, "Keep your message under 1000 characters"),
  /** Hidden from people; only bots fill it in. */
  website: z.string().max(200),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(255, "That email is too long")
    .email("Enter a valid email address"),
  website: z.string().max(200),
});
