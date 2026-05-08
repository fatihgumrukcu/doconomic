// ─── Common ───────────────────────────────────────────────────────────────────

export type ID = string;

export interface Timestamps {
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

// ─── User ─────────────────────────────────────────────────────────────────────

export interface User {
  id: ID;
  email: string;
  name: string | null;
  avatarUrl: string | null;
  plan: "free" | "pro" | "enterprise";
  createdAt: string;
}

// ─── Document ─────────────────────────────────────────────────────────────────

export type DocumentStatus = "processing" | "ready" | "error";

export interface Document extends Timestamps {
  id: ID;
  name: string;
  size: number;
  mimeType: string;
  status: DocumentStatus;
  pageCount?: number;
  userId: ID;
}

// ─── UI ───────────────────────────────────────────────────────────────────────

export type ThemeMode = "light" | "dark" | "system";

export type NavItem = {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
  external?: boolean;
};
