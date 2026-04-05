import { create } from "zustand";

interface FilterState {
  search: string;
  setSearch: (search: string) => void;
  dateRange: { from: Date | null; to: Date | null };
  setDateRange: (range: { from: Date | null; to: Date | null }) => void;
  status: string | null;
  setStatus: (status: string | null) => void;
  category: string | null;
  setCategory: (category: string | null) => void;
  sortBy: string;
  setSortBy: (sortBy: string) => void;
  sortOrder: "asc" | "desc";
  setSortOrder: (order: "asc" | "desc") => void;
  page: number;
  setPage: (page: number) => void;
  pageSize: number;
  setPageSize: (size: number) => void;
  reset: () => void;
}

const initialState = {
  search: "",
  dateRange: { from: null, to: null },
  status: null,
  category: null,
  sortBy: "createdAt",
  sortOrder: "desc" as const,
  page: 1,
  pageSize: 25,
};

export const useFilterStore = create<FilterState>((set) => ({
  ...initialState,
  setSearch: (search) => set({ search, page: 1 }),
  setDateRange: (dateRange) => set({ dateRange, page: 1 }),
  setStatus: (status) => set({ status, page: 1 }),
  setCategory: (category) => set({ category, page: 1 }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSortOrder: (sortOrder) => set({ sortOrder }),
  setPage: (page) => set({ page }),
  setPageSize: (pageSize) => set({ pageSize, page: 1 }),
  reset: () => set(initialState),
}));
