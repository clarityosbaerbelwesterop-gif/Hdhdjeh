export interface FinanceAccount {
  id: string;
  name: string;
  type: "BANK" | "CASH" | "INVESTMENT" | "SAVINGS" | "CREDIT" | "RECEIVABLE" | "PAYABLE";
  currency: string;
  balance: number;
  iban?: string;
  bic?: string;
  bankName?: string;
  status: "ACTIVE" | "INACTIVE" | "ARCHIVED";
}

export interface Transaction {
  id: string;
  accountId: string;
  account?: FinanceAccount;
  date: string;
  description: string;
  amount: number;
  type: "INCOME" | "EXPENSE" | "TRANSFER";
  category: string;
  reference?: string;
  status: "PENDING" | "COMPLETED" | "CANCELLED" | "RECONCILED";
  invoiceId?: string;
}

export interface Invoice {
  id: string;
  number: string;
  contactId?: string;
  type: "OUTGOING" | "INCOMING" | "CREDIT_NOTE";
  status: "DRAFT" | "SENT" | "PAID" | "OVERDUE" | "CANCELLED" | "PARTIALLY_PAID";
  issueDate: string;
  dueDate: string;
  subtotal: number;
  taxAmount: number;
  total: number;
  currency: string;
  notes?: string;
  terms?: string;
  items: InvoiceItem[];
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  total: number;
}

export interface Budget {
  id: string;
  name: string;
  departmentId?: string;
  amount: number;
  spent: number;
  period: string;
  category?: string;
  status: "ACTIVE" | "INACTIVE" | "ARCHIVED";
}

export type FinanceTypes = {
  account: FinanceAccount;
  transaction: Transaction;
  invoice: Invoice;
  budget: Budget;
};
