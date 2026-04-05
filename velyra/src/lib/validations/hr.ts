import { z } from "zod";

export const employeeSchema = z.object({
  employeeNumber: z.string().min(1, "Mitarbeiternummer ist erforderlich"),
  firstName: z.string().min(1, "Vorname ist erforderlich"),
  lastName: z.string().min(1, "Nachname ist erforderlich"),
  email: z.string().email("Ungültige E-Mail-Adresse"),
  phone: z.string().optional(),
  position: z.string().min(1, "Position ist erforderlich"),
  departmentId: z.string().min(1, "Abteilung ist erforderlich"),
  managerId: z.string().optional(),
  salary: z.coerce.number().positive("Gehalt muss positiv sein"),
  currency: z.string().default("EUR"),
  employmentType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERN", "FREELANCE"]).default("FULL_TIME"),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
});

export const departmentSchema = z.object({
  name: z.string().min(1, "Name ist erforderlich"),
  managerId: z.string().optional(),
  parentId: z.string().optional(),
  budget: z.coerce.number().min(0).default(0),
});

export const performanceReviewSchema = z.object({
  employeeId: z.string().min(1),
  reviewerId: z.string().min(1),
  period: z.string().min(1),
  overallScore: z.coerce.number().min(1).max(5),
  goals: z.array(z.object({
    title: z.string(),
    status: z.enum(["pending", "in_progress", "completed"]),
    score: z.number().min(1).max(5).optional(),
  })).default([]),
  feedback: z.string().optional(),
});

export type EmployeeFormData = z.infer<typeof employeeSchema>;
export type DepartmentFormData = z.infer<typeof departmentSchema>;
export type PerformanceReviewFormData = z.infer<typeof performanceReviewSchema>;
