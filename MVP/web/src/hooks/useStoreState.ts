// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file useStoreState.ts
 * @description Persistent storefront state hook for language, theme, filters, Fitting Room, cart, and orders.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useEffect, useMemo, useState } from 'react';
import { STORE_PRODUCTS } from '../data/products';
import type {
  CartItem,
  CustomerProfile,
  FilterState,
  FittingSlot,
  Language,
  NavTab,
  Product,
  SortOption,
  StoreOrder,
  ThemeMode,
} from '../types/store';

export const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  maxPriceIqd: 500000,
  onlySale: false,
  minRating: 0,
  searchQuery: '',
};

const DEFAULT_EQUIPPED: Partial<Record<FittingSlot, Product>> = {
  bottom: STORE_PRODUCTS.find((p) => p.id === 'trousers-charcoal'),
  footwear: STORE_PRODUCTS.find((p) => p.id === 'sneakers-mono'),
  top: STORE_PRODUCTS.find((p) => p.id === 'sweater-navy'),
  headwear: STORE_PRODUCTS.find((p) => p.id === 'cap-camel'),
  outerwear: STORE_PRODUCTS.find((p) => p.id === 'puffer-army'),
};

const DEFAULT_PROFILE: CustomerProfile = {
  id: 'cust-1',
  fullName: 'علي حسين',
  phone: '07701234567',
  city: 'بغداد - المنصور',
  heightCm: 178,
  weightKg: 76,
  fitPreference: 'regular',
};

export function useStoreState(orderPlacedText: string) {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('store_lang') as Language) || 'ar');
  const [theme, setTheme] = useState<ThemeMode>(() => (localStorage.getItem('store_theme') as ThemeMode) || 'dark');
  const [activeTab, setActiveTab] = useState<NavTab>(() => (localStorage.getItem('store_tab') as NavTab) || 'new-arrivals');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [equipped, setEquipped] = useState<Partial<Record<FittingSlot, Product>>>(DEFAULT_EQUIPPED);
  const [isScanning, setIsScanning] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>(['puffer-army']);
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'puffer-army', size: 'L', quantity: 1 },
    { productId: 'trousers-charcoal', size: '32', quantity: 1 },
  ]);
  const [profile, setProfile] = useState<CustomerProfile>(DEFAULT_PROFILE);
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('store_lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('store_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('store_tab', activeTab);
  }, [activeTab]);

  const visibleProducts = useMemo(() => {
    const list = STORE_PRODUCTS.filter((p) => {
      if (activeTab === 'new-arrivals' && !p.isNew) return false;
      if (activeTab === 'sale' && !p.isSale) return false;
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (p.priceIqd > filters.maxPriceIqd) return false;
      if (filters.onlySale && !p.isSale) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceIqd - b.priceIqd;
      if (sortBy === 'price-desc') return b.priceIqd - a.priceIqd;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [activeTab, filters, sortBy]);

  const tryOnProduct = (product: Product) => {
    setIsScanning(true);
    setEquipped((prev) => ({ ...prev, [product.slot]: product }));
    setTimeout(() => setIsScanning(false), 700);
  };

  const addToBag = (product: Product, size = product.sizes[0]) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === product.id && i.size === size);
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...prev, { productId: product.id, size, quantity: 1 }];
    });
  };

  const placeOrder = () => {
    const subtotal = cart.reduce(
      (s, i) => s + (STORE_PRODUCTS.find((p) => p.id === i.productId)?.priceIqd ?? 0) * i.quantity,
      0
    );
    const newOrder: StoreOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      items: cart,
      totalIqd: subtotal + 5000,
      status: 'pending',
      customerName: profile.fullName,
      phone: profile.phone,
      address: profile.city,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setToast(orderPlacedText);
    setTimeout(() => setToast(''), 3500);
  };

  return {
    lang, setLang, theme, setTheme, activeTab, setActiveTab, sortBy, setSortBy,
    filters, setFilters, equipped, setEquipped, isScanning, wishlist, setWishlist,
    cart, setCart, profile, setProfile, orders, toast, visibleProducts,
    tryOnProduct, addToBag, placeOrder,
  };
}
