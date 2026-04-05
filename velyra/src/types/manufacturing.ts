export interface Product {
  id: string;
  name: string;
  sku: string;
  description?: string;
  category: string;
  version: string;
  status: "DRAFT" | "ACTIVE" | "DISCONTINUED" | "ARCHIVED";
  bom: BOMItem[];
  specifications: Record<string, string>;
}

export interface BOMItem {
  itemId: string;
  name: string;
  quantity: number;
  unit: string;
  costPerUnit: number;
}

export interface ProductionOrder {
  id: string;
  number: string;
  productId: string;
  product?: Product;
  quantity: number;
  completed: number;
  rejected: number;
  startDate: string;
  endDate?: string;
  actualEnd?: string;
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  status: "PLANNED" | "IN_PROGRESS" | "COMPLETED" | "ON_HOLD" | "CANCELLED";
  notes?: string;
}

export type ManufacturingTypes = {
  product: Product;
  productionOrder: ProductionOrder;
};
