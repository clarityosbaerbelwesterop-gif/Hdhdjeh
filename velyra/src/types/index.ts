export type { FinanceTypes } from "./finance";
export type { HRTypes } from "./hr";
export type { SupplyChainTypes } from "./supply-chain";
export type { ManufacturingTypes } from "./manufacturing";
export type { SalesTypes } from "./sales";

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export type SortOrder = "asc" | "desc";

export interface QueryParams {
  search?: string;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: SortOrder;
  status?: string;
  category?: string;
  dateFrom?: string;
  dateTo?: string;
}
