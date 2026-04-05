import { z } from "zod";

export const transactionSchema = z.object({
  accountId: z.string().min(1, "Konto ist erforderlich"),
  date: z.coerce.date(),
  description: z.string().min(1, "Beschreibung ist erforderlich").max(500),
  amount: z.coerce.number().refine((val) => val !== 0, "Betrag darf nicht 0 sein"),
  type: z.enum(["INCOME", "EXPENSE", "TRANSFER"]),
  category: z.string().min(1, "Kategorie ist erforderlich"),
  reference: z.string().optional(),
  status: z.enum(["PENDING", "COMPLETED", "CANCELLED", "RECONCILED"]).default("PENDING"),
});

export const invoiceSchema = z.object({
  contactId: z.string().optional(),
  type: z.enum(["OUTGOING", "INCOMING", "CREDIT_NOTE"]).default("OUTGOING"),
  issueDate: z.coerce.date(),
  dueDate: z.coerce.date(),
  notes: z.string().optional(),
  terms: z.string().optional(),
  items: z.array(
    z.object({
      description: z.string().min(1),
      quantity: z.coerce.number().positive(),
      unitPrice: z.coerce.number().min(0),
      taxRate: z.coerce.number().min(0).max(100).default(19),
    })
  ).min(1, "Mindestens eine Position ist erforderlich"),
});

export const budgetSchema = z.object({
  name: z.string().min(1, "Name ist erforderlich"),
  departmentId: z.string().optional(),
  amount: z.coerce.number().positive("Budget muss positiv sein"),
  period: z.string().min(1, "Zeitraum ist erforderlich"),
  category: z.string().optional(),
});

export const accountSchema = z.object({
  name: z.string().min(1, "Name ist erforderlich"),
  type: z.enum(["BANK", "CASH", "INVESTMENT", "SAVINGS", "CREDIT", "RECEIVABLE", "PAYABLE"]),
  currency: z.string().default("EUR"),
  iban: z.string().optional(),
  bic: z.string().optional(),
  bankName: z.string().optional(),
});

export type TransactionFormData = z.infer<typeof transactionSchema>;
export type InvoiceFormData = z.infer<typeof invoiceSchema>;
export type BudgetFormData = z.infer<typeof budgetSchema>;
export type AccountFormData = z.infer<typeof accountSchema>;
