export interface Contact {
  id: string;
  type: "COMPANY" | "PERSON";
  company?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  website?: string;
  address: Record<string, string>;
  industry?: string;
  size?: string;
  source?: string;
  tags: string[];
}

export interface Deal {
  id: string;
  title: string;
  contactId: string;
  contact?: Contact;
  ownerId: string;
  value: number;
  currency: string;
  stage: "DISCOVERY" | "QUALIFICATION" | "PROPOSAL" | "NEGOTIATION" | "CLOSED_WON" | "CLOSED_LOST";
  probability: number;
  product?: string;
  closeDate?: string;
  wonDate?: string;
  lostDate?: string;
  lostReason?: string;
  notes?: string;
}

export interface Quote {
  id: string;
  number: string;
  dealId?: string;
  contactId: string;
  contact?: Contact;
  status: "DRAFT" | "SENT" | "ACCEPTED" | "REJECTED" | "EXPIRED";
  validUntil: string;
  subtotal: number;
  taxAmount: number;
  total: number;
  items: Array<{ description: string; quantity: number; unitPrice: number; taxRate: number }>;
  terms?: string;
}

export interface Activity {
  id: string;
  userId: string;
  type: "call" | "email" | "meeting" | "note" | "task";
  title: string;
  description?: string;
  contactId?: string;
  dealId?: string;
  dueDate?: string;
  completed: boolean;
}

export type SalesTypes = {
  contact: Contact;
  deal: Deal;
  quote: Quote;
  activity: Activity;
};
