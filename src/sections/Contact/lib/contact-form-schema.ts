import { z } from "zod";
import { TFunction } from "i18next";

// Define object schema for contact form data validation
export const createContactFormSchema = (t: TFunction) =>
  z.object({
    name: z.string().min(1, t("contact.form.validation.name")),
    email: z.string().min(1, t("contact.form.validation.email")).email(t("contact.form.validation.emailInvalid")),
    subject: z.string().min(1, t("contact.form.validation.subject")),
    message: z.string().min(1, t("contact.form.validation.message")),
  });

// Infer TypeScript type from schema object
export type TContactFormSchema = z.infer<ReturnType<typeof createContactFormSchema>>;
