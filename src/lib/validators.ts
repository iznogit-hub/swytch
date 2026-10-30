import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, { message: "Name is required." }),
  email: z.string().trim().email({ message: "Valid email is required." }),
  message: z.string().trim().min(10, { message: "Message must be at least 10 characters." }).max(5000),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
