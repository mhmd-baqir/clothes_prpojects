// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file mockDashboard.ts
 * @description Initial seed data for MVP/dashboard staff RBAC, customer orders, and inventory.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import type { DashboardOrder, InventoryProduct, StaffAccount } from '../types/dashboard';

export const INITIAL_STAFF: StaffAccount[] = [
  {
    id: 'staff-owner',
    fullName: 'مصطفى الكاظمي',
    jobTitleAr: 'صاحب المحل والمدير العام',
    jobTitleEn: 'Store Owner & General Manager',
    phone: '07701000001',
    isOwner: true,
    isActive: true,
    permissions: [
      'view_orders',
      'approve_orders',
      'manage_products',
      'manage_inventory',
      'manage_staff',
      'view_analytics',
    ],
    createdAt: '2026-10-01',
  },
  {
    id: 'staff-orders',
    fullName: 'زهراء عادل',
    jobTitleAr: 'مشرفة موافقة الطلبات',
    jobTitleEn: 'Order Approval Supervisor',
    phone: '07802223344',
    isOwner: false,
    isActive: true,
    permissions: ['view_orders', 'approve_orders'],
    createdAt: '2026-10-15',
  },
  {
    id: 'staff-stock',
    fullName: 'كرار جاسم',
    jobTitleAr: 'أمين المخزن والمنتجات',
    jobTitleEn: 'Inventory & Catalog Specialist',
    phone: '07713334455',
    isOwner: false,
    isActive: true,
    permissions: ['manage_products', 'manage_inventory', 'view_analytics'],
    createdAt: '2026-11-02',
  },
];

export const INITIAL_ORDERS: DashboardOrder[] = [
  {
    id: 'ORD-4821',
    customerName: 'علي حسين',
    phone: '07701234567',
    city: 'بغداد - المنصور',
    bodySummary: '178 cm · 76 kg · Regular (AI: L)',
    itemsSummary: 'جاكيت منفوخ زيتي عسكري (L) + بنطال فحمي (32)',
    totalIqd: 283000,
    status: 'pending',
    createdAt: '2026-11-23 00:40',
  },
  {
    id: 'ORD-4820',
    customerName: 'نور الهدى كريم',
    phone: '07815556677',
    city: 'أربيل - عينكاوا',
    bodySummary: '166 cm · 58 kg · Slim (AI: S)',
    itemsSummary: 'معطف ترينش صوف جملي (S)',
    totalIqd: 454000,
    status: 'pending',
    createdAt: '2026-11-23 00:15',
  },
  {
    id: 'ORD-4819',
    customerName: 'حيدر علاء',
    phone: '07728889900',
    city: 'البصرة - العشار',
    bodySummary: '183 cm · 88 kg · Oversized (AI: XL)',
    itemsSummary: 'جاكيت جلد طبيعي بني داكن (XL) + حذاء جلد (44)',
    totalIqd: 464000,
    status: 'approved',
    createdAt: '2026-11-22 21:30',
    handledBy: 'زهراء عادل',
  },
];

export const INITIAL_INVENTORY: InventoryProduct[] = [
  { id: 'trench-camel', nameAr: 'معطف ترينش صوف جملي', nameEn: 'Camel Wool Trench Coat', categoryAr: 'معاطف', categoryEn: 'Outerwear', priceIqd: 449000, stock: 14, isSale: false },
  { id: 'puffer-army', nameAr: 'جاكيت منفوخ زيتي عسكري', nameEn: 'Army Green Puffer Jacket', categoryAr: 'جاكيتات', categoryEn: 'Outerwear', priceIqd: 189000, stock: 6, isSale: true },
  { id: 'denim-indigo', nameAr: 'جاكيت دينم نيلي كلاسيكي', nameEn: 'Indigo Denim Trucker Jacket', categoryAr: 'جاكيتات', categoryEn: 'Outerwear', priceIqd: 119000, stock: 22, isSale: false },
  { id: 'bomber-olive', nameAr: 'جاكيت بومبر زيتوني مبطن', nameEn: 'Olive Bomber Jacket', categoryAr: 'جاكيتات', categoryEn: 'Outerwear', priceIqd: 159000, stock: 4, isSale: false },
  { id: 'biker-leather', nameAr: 'جاكيت جلد طبيعي بني داكن', nameEn: 'Dark Brown Leather Biker Jacket', categoryAr: 'جاكيتات', categoryEn: 'Outerwear', priceIqd: 349000, stock: 9, isSale: true },
];
