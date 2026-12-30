// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file store.ts
 * @description Core domain types for the MVP/web storefront and AI fitting room.
 * @created 2026-11-23
 * @modified 2026-11-23
 */

export type Language = 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';
export type NavTab = 'home' | 'shop' | 'new-arrivals' | 'sale';
export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating';
export type FittingSlot = 'headwear' | 'top' | 'outerwear' | 'bottom' | 'footwear';
export type FitPreference = 'slim' | 'regular' | 'oversized';
export type OrderStatus = 'pending' | 'approved' | 'preparing' | 'shipped' | 'delivered';
export type CutTag = 'elongating' | 'structured' | 'relaxed' | 'balanced';

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  category: 'outerwear' | 'tops' | 'bottoms' | 'footwear' | 'accessories';
  slot: FittingSlot;
  cutTag?: CutTag;
  priceIqd: number;
  originalPriceIqd?: number;
  rating: number;
  isNew: boolean;
  isSale: boolean;
  sizes: string[];
  colorHex: string;
  secondaryHex?: string;
  colorNameAr: string;
  colorNameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  imageUrl?: string;
  mannequinImageUrl?: string;
  visualType:
    | 'trench'
    | 'puffer'
    | 'denim'
    | 'bomber'
    | 'biker'
    | 'trousers'
    | 'sweater'
    | 'sneakers'
    | 'cap'
    | 'cargo'
    | 'shirt'
    | 'hoodie'
    | 'boots'
    | 'bag';
}

export interface CustomerProfile {
  id: string;
  fullName: string;
  phone: string;
  city: string;
  heightCm: number;
  weightKg: number;
  fitPreference: FitPreference;
  aiApiKey?: string;
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface StoreOrder {
  id: string;
  createdAt: string;
  items: CartItem[];
  totalIqd: number;
  status: OrderStatus;
  customerName: string;
  phone: string;
  address: string;
}

export interface FilterState {
  category: 'all' | Product['category'];
  maxPriceIqd: number;
  onlySale: boolean;
  minRating: number;
  searchQuery: string;
}
