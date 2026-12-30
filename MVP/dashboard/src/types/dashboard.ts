// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file dashboard.ts
 * @description Domain types for Staff/Owner RBAC dashboard, orders, and inventory.
 * @created 2026-11-23
 * @modified 2026-11-23
 */

export type Language = 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';
export type DashboardTab = 'overview' | 'orders' | 'products' | 'staff';

export type PermissionKey =
  | 'view_orders'
  | 'approve_orders'
  | 'manage_products'
  | 'manage_inventory'
  | 'manage_staff'
  | 'view_analytics';

export interface StaffAccount {
  id: string;
  fullName: string;
  jobTitleAr: string;
  jobTitleEn: string;
  phone: string;
  isOwner: boolean;
  isActive: boolean;
  permissions: PermissionKey[];
  createdAt: string;
}

export type OrderStatus = 'pending' | 'approved' | 'rejected' | 'preparing' | 'shipped' | 'delivered';

export interface DashboardOrder {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  bodySummary: string;
  itemsSummary: string;
  totalIqd: number;
  status: OrderStatus;
  createdAt: string;
  handledBy?: string;
}

export interface InventoryProduct {
  id: string;
  nameAr: string;
  nameEn: string;
  categoryAr: string;
  categoryEn: string;
  priceIqd: number;
  stock: number;
  isSale: boolean;
}
