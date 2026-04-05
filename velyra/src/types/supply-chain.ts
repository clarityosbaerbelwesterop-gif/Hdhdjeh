export interface Supplier {
  id: string;
  name: string;
  category: string;
  email?: string;
  phone?: string;
  website?: string;
  country: string;
  rating: number;
  leadTimeDays: number;
  paymentTerms?: string;
  status: "ACTIVE" | "INACTIVE" | "ARCHIVED";
}

export interface Warehouse {
  id: string;
  name: string;
  code: string;
  address: Record<string, string>;
  capacity: number;
  type: string;
  status: "ACTIVE" | "INACTIVE" | "ARCHIVED";
  itemCount?: number;
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  description?: string;
  category: string;
  quantity: number;
  minStock: number;
  maxStock?: number;
  unitPrice: number;
  costPrice: number;
  warehouseId: string;
  warehouse?: Warehouse;
  supplierId?: string;
  supplier?: Supplier;
  unit: string;
  status: "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK" | "DISCONTINUED";
}

export interface PurchaseOrder {
  id: string;
  number: string;
  supplierId: string;
  supplier?: Supplier;
  status: "DRAFT" | "SUBMITTED" | "APPROVED" | "ORDERED" | "RECEIVED" | "CANCELLED";
  orderDate: string;
  deliveryDate?: string;
  subtotal: number;
  taxAmount: number;
  total: number;
  notes?: string;
  items: Array<{ itemId: string; name: string; quantity: number; unitPrice: number }>;
}

export type SupplyChainTypes = {
  supplier: Supplier;
  warehouse: Warehouse;
  item: InventoryItem;
  purchaseOrder: PurchaseOrder;
};
