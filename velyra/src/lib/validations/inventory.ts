import { z } from "zod";

export const inventoryItemSchema = z.object({
  sku: z.string().min(1, "SKU ist erforderlich"),
  name: z.string().min(1, "Name ist erforderlich"),
  description: z.string().optional(),
  category: z.string().min(1, "Kategorie ist erforderlich"),
  quantity: z.coerce.number().int().min(0).default(0),
  minStock: z.coerce.number().int().min(0).default(0),
  maxStock: z.coerce.number().int().positive().optional(),
  unitPrice: z.coerce.number().min(0, "Preis muss positiv sein"),
  costPrice: z.coerce.number().min(0).default(0),
  warehouseId: z.string().min(1, "Lager ist erforderlich"),
  supplierId: z.string().optional(),
  unit: z.string().default("pcs"),
});

export const warehouseSchema = z.object({
  name: z.string().min(1, "Name ist erforderlich"),
  code: z.string().min(1, "Code ist erforderlich").max(10),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    zip: z.string().optional(),
    country: z.string().optional(),
  }).default({}),
  capacity: z.coerce.number().int().min(0).default(0),
  type: z.string().default("standard"),
});

export const supplierSchema = z.object({
  name: z.string().min(1, "Name ist erforderlich"),
  category: z.string().min(1, "Kategorie ist erforderlich"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  country: z.string().min(1, "Land ist erforderlich"),
  leadTimeDays: z.coerce.number().int().min(0).default(7),
  paymentTerms: z.string().optional(),
});

export const purchaseOrderSchema = z.object({
  supplierId: z.string().min(1, "Lieferant ist erforderlich"),
  orderDate: z.coerce.date(),
  deliveryDate: z.coerce.date().optional(),
  notes: z.string().optional(),
  items: z.array(z.object({
    itemId: z.string(),
    name: z.string(),
    quantity: z.coerce.number().int().positive(),
    unitPrice: z.coerce.number().positive(),
  })).min(1, "Mindestens eine Position ist erforderlich"),
});

export type InventoryItemFormData = z.infer<typeof inventoryItemSchema>;
export type WarehouseFormData = z.infer<typeof warehouseSchema>;
export type SupplierFormData = z.infer<typeof supplierSchema>;
export type PurchaseOrderFormData = z.infer<typeof purchaseOrderSchema>;
