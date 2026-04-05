export interface Employee {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position: string;
  departmentId: string;
  department?: Department;
  managerId?: string;
  salary: number;
  currency: string;
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN" | "FREELANCE";
  startDate: string;
  endDate?: string;
  status: "ACTIVE" | "ON_LEAVE" | "TERMINATED" | "SUSPENDED";
}

export interface Department {
  id: string;
  name: string;
  managerId?: string;
  parentId?: string;
  budget: number;
  employeeCount?: number;
}

export interface PerformanceReview {
  id: string;
  employeeId: string;
  reviewerId: string;
  period: string;
  overallScore: number;
  goals: Array<{ title: string; status: string; score?: number }>;
  feedback?: string;
  status: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  period: string;
  baseSalary: number;
  bonus: number;
  deductions: number;
  taxAmount: number;
  netPay: number;
  status: string;
  paidAt?: string;
}

export type HRTypes = {
  employee: Employee;
  department: Department;
  review: PerformanceReview;
  payroll: PayrollRecord;
};
