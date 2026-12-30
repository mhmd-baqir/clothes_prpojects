// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file mobileCatalog.ts
 * @description Catalog items with studio photos, AR/EN translations, and IQD/size helpers for MVP/mobile.
 * @created 2026-11-23
 * @modified 2026-11-23
 */

export type Language = 'ar' | 'en';
export type MobileTab = 'shop' | 'fitting' | 'bag' | 'profile';

export interface MobileProduct {
  id: string;
  nameAr: string;
  nameEn: string;
  slot: 'outerwear' | 'top' | 'bottom' | 'headwear';
  priceIqd: number;
  originalPriceIqd?: number;
  rating: number;
  colorHex: string;
  imageUrl: string;
  mannequinImageUrl?: string;
}

export const MOBILE_PRODUCTS: MobileProduct[] = [
  { id: 'trench-camel', nameAr: 'معطف ترينش صوف جملي', nameEn: 'Camel Wool Trench Coat', slot: 'outerwear', priceIqd: 449000, rating: 3.9, colorHex: '#9C5C2B', imageUrl: '/images/trench-camel.jpg', mannequinImageUrl: '/images/mannequin-trench.jpg' },
  { id: 'puffer-army', nameAr: 'جاكيت منفوخ زيتي عسكري', nameEn: 'Army Green Puffer Jacket', slot: 'outerwear', priceIqd: 189000, originalPriceIqd: 229000, rating: 4.3, colorHex: '#4E5835', imageUrl: '/images/puffer-army.jpg', mannequinImageUrl: '/images/mannequin-puffer.jpg' },
  { id: 'denim-indigo', nameAr: 'جاكيت دينم نيلي كلاسيكي', nameEn: 'Indigo Denim Jacket', slot: 'outerwear', priceIqd: 119000, rating: 3.6, colorHex: '#2B4263', imageUrl: '/images/denim-indigo.jpg' },
  { id: 'bomber-olive', nameAr: 'جاكيت بومبر زيتوني مبطن', nameEn: 'Olive Bomber Jacket', slot: 'outerwear', priceIqd: 159000, rating: 4.4, colorHex: '#3F4A32', imageUrl: '/images/bomber-olive.jpg' },
  { id: 'biker-leather', nameAr: 'جاكيت جلد بني داكن', nameEn: 'Leather Biker Jacket', slot: 'outerwear', priceIqd: 349000, originalPriceIqd: 429000, rating: 3.8, colorHex: '#3A231E', imageUrl: '/images/biker-leather.jpg', mannequinImageUrl: '/images/mannequin-biker.jpg' },
  { id: 'trousers-charcoal', nameAr: 'بنطال قماش فحمي', nameEn: 'Charcoal Trousers', slot: 'bottom', priceIqd: 89000, rating: 4.6, colorHex: '#3A3D42', imageUrl: '/images/trousers-charcoal.jpg' },
];

export const mobileText: Record<Language, Record<string, string>> = {
  ar: {
    brand: 'STORE',
    tabShop: 'المتجر',
    tabFitting: 'القياس الذكي',
    tabBag: 'السلة',
    tabProfile: 'حسابي',
    newArrivals: 'وصل حديثاً',
    tryOn: 'قياس',
    addToBag: 'للسلة',
    fittingTitle: 'غرفة القياس الذكية',
    aiFit: 'المقاس المقترح بالذكاء الاصطناعي',
    startOver: 'إعادة ضبط',
    bagEmpty: 'السلة فارغة حالياً',
    checkout: 'إتمام الطلب',
    orderSuccess: 'تم إرسال الطلب بانتظار موافقة الموظف',
    profileTitle: 'حسابي وقياسات الجسم',
    height: 'الطول (سم)',
    weight: 'الوزن (كغم)',
    phone: 'الهاتف (+964)',
    save: 'حفظ القياسات',
    saved: 'تم الحفظ بنجاح',
    iqd: 'د.ع',
  },
  en: {
    brand: 'STORE',
    tabShop: 'Shop',
    tabFitting: 'Fitting',
    tabBag: 'Bag',
    tabProfile: 'Profile',
    newArrivals: 'New Arrivals',
    tryOn: 'Try On',
    addToBag: 'Add',
    fittingTitle: 'AI Fitting Room',
    aiFit: 'AI Recommended Size',
    startOver: 'Start over',
    bagEmpty: 'Your bag is empty',
    checkout: 'Place Order',
    orderSuccess: 'Order sent for staff approval',
    profileTitle: 'Account & Body Fit',
    height: 'Height (cm)',
    weight: 'Weight (kg)',
    phone: 'Phone (+964)',
    save: 'Save Measurements',
    saved: 'Measurements saved',
    iqd: 'IQD',
  },
};

export function formatIqd(amount: number, lang: Language): string {
  return `${new Intl.NumberFormat('en-US').format(amount)} ${mobileText[lang].iqd}`;
}

export function getAiSize(heightCm: number, weightKg: number): string {
  if (heightCm < 168 && weightKg < 64) return 'S';
  if (heightCm < 176 && weightKg < 76) return 'M';
  if (heightCm < 184 && weightKg < 90) return 'L';
  return 'XL';
}
