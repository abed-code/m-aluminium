import { z } from "zod";

export const serviceIds = [
  "windows",
  "doors",
  "sliding",
  "pergolas",
  "railings",
  "custom",
] as const;

export type ServiceId = (typeof serviceIds)[number];

// Error messages are keys into content.contact.form.errors, so both the browser
// and the server can validate without knowing the language.
export const quoteSchema = z.object({
  name: z.string().trim().min(2, "name").max(100, "name"),
  phone: z
    .string()
    .trim()
    .max(25, "phone")
    .regex(/^\+?(?:[\s().-]*\p{Nd}){7,15}[\s().-]*$/u, "phone"),
  email: z
    .string()
    .trim()
    .max(200, "email")
    .refine((v) => v === "" || z.email().safeParse(v).success, "email"),
  service: z.enum(serviceIds, { error: "service" }),
  message: z.string().trim().min(10, "message").max(3000, "message"),
});

export type Quote = z.infer<typeof quoteSchema>;
