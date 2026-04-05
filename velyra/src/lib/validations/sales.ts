import { z } from "zod";

export const dealSchema = z.object({
  title: z.string().min(1, "Titel ist erforderlich"),
  contactId: z.string().min(1, "Kontakt ist erforderlich"),
  ownerId: z.string().min(1, "Verantwortlicher ist erforderlich"),
  value: z.coerce.number().positive("Wert muss positiv sein"),
  currency: z.string().default("EUR"),
  stage: z.enum(["DISCOVERY", "QUALIFICATION", "PROPOSAL", "NEGOTIATION", "CLOSED_WON", "CLOSED_LOST"]).default("DISCOVERY"),
  probability: z.coerce.number().int().min(0).max(100).default(10),
  product: z.string().optional(),
  closeDate: z.coerce.date().optional(),
  notes: z.string().optional(),
});

export const contactSchema = z.object({
  type: z.enum(["COMPANY", "PERSON"]).default("COMPANY"),
  company: z.string().optional(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  industry: z.string().optional(),
  size: z.string().optional(),
  source: z.string().optional(),
});

export const quoteSchema = z.object({
  dealId: z.string().optional(),
  contactId: z.string().min(1, "Kontakt ist erforderlich"),
  validUntil: z.coerce.date(),
  terms: z.string().optional(),
  items: z.array(z.object({
    description: z.string().min(1),
    quantity: z.coerce.number().positive(),
    unitPrice: z.coerce.number().min(0),
    taxRate: z.coerce.number().min(0).max(100).default(19),
  })).min(1, "Mindestens eine Position ist erforderlich"),
});

export const activitySchema = z.object({
  type: z.enum(["call", "email", "meeting", "note", "task"]),
  title: z.string().min(1, "Titel ist erforderlich"),
  description: z.string().optional(),
  contactId: z.string().optional(),
  dealId: z.string().optional(),
  dueDate: z.coerce.date().optional(),
});

export type DealFormData = z.infer<typeof dealSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
export type QuoteFormData = z.infer<typeof quoteSchema>;
export type ActivityFormData = z.infer<typeof activitySchema>;
