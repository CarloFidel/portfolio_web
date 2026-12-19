
import { z } from "zod";

export const contactFormSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "nameMin")
        .max(100, "nameMax"),

    email: z
        .email({ message: "emailInvalid" })
        .trim()
        .max(254, "emailMax"),

    category: z
        .string()
        .trim()
        .min(1, "categoryMin")
        .max(100, "categoryMax"),

    message: z
        .string()
        .trim()
        .min(10, "messageMin")
        .max(5000, "messageMax"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
