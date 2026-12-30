// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file ProductDetailModal.tsx
 * @description Shopini-inspired product inspection dialog with quantity stepper, trust badges, and AI size fit.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useState } from 'react';
import { Headphones, Minus, Plus, ShieldCheck, Shirt, ShoppingBag, Sparkles, Star, Truck, X } from 'lucide-react';
import type { CustomerProfile, Language, Product } from '../types/store';
import { formatIQD, recommendSize } from '../utils/formatters';
import { GarmentIllustration } from './GarmentIllustration';

interface ProductDetailModalProps {
  product: Product;
  profile: CustomerProfile;
  lang: Language;
  t: Record<string, string>;
  onAddToBag: (product: Product, size: string) => void;
  onTryOn: (product: Product) => void;
  onClose: () => void;
}

export function ProductDetailModal({
  product, profile, lang, t, onAddToBag, onTryOn, onClose,
}: ProductDetailModalProps) {
  const aiFit = recommendSize(profile.heightCm, profile.weightKg, profile.fitPreference);
  const initialSize = product.sizes.includes(aiFit.size) ? aiFit.size : product.sizes[0];
  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [qty, setQty] = useState(1);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="animate-modal-3d w-full max-w-2xl rounded-[10px] bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-5 shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="rounded-xl bg-[#18181b] flex items-center justify-center p-4">
          <GarmentIllustration product={product} className="w-full h-64" />
        </div>

        <div className="flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-lg font-bold">{lang === 'ar' ? product.nameAr : product.nameEn}</h2>
              <button type="button" onClick={onClose} aria-label={t.close} className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
              <span>·</span>
              <span>{lang === 'ar' ? product.colorNameAr : product.colorNameEn}</span>
            </div>

            <p className="mt-2.5 text-xl font-extrabold text-amber-500">{formatIQD(product.priceIqd, lang)}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
              {lang === 'ar' ? product.descriptionAr : product.descriptionEn}
            </p>

            <div className="mt-3 rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                {t.aiFitBadge}
              </span>
              <span className="font-bold text-amber-500">{aiFit.size}</span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      selectedSize === size ? 'bg-amber-500 border-amber-500 text-white' : 'bg-zinc-100 dark:bg-white/5 border-zinc-200 dark:border-white/10'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-white/10 px-2 py-1">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="cursor-pointer"><Minus className="w-3.5 h-3.5" /></button>
                <span className="text-xs font-bold w-4 text-center">{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)} className="cursor-pointer"><Plus className="w-3.5 h-3.5" /></button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { icon: ShieldCheck, label: lang === 'ar' ? 'جودة مضمونة' : 'Quality' },
                { icon: Headphones, label: lang === 'ar' ? 'دعم 24 ساعة' : '24/7 Support' },
                { icon: Truck, label: lang === 'ar' ? 'توصيل سريع' : 'Fast Delivery' },
              ].map((badge) => {
                const Icon = badge.icon;
                return (
                  <div key={badge.label} className="rounded-lg bg-zinc-100 dark:bg-white/5 p-2 text-[10px] font-medium flex flex-col items-center gap-1">
                    <Icon className="w-3.5 h-3.5 text-amber-500" />
                    <span>{badge.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { onTryOn(product); onClose(); }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 dark:border-white/15 py-2.5 text-xs font-bold hover:bg-zinc-100 dark:hover:bg-white/10 transition cursor-pointer"
            >
              <Shirt className="w-4 h-4 text-amber-500" />
              <span>{t.tryOn}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                for (let i = 0; i < qty; i++) onAddToBag(product, selectedSize);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white py-2.5 text-xs font-bold transition cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t.addToBag}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
