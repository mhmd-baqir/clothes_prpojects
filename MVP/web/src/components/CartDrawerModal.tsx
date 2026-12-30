// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file CartDrawerModal.tsx
 * @description Custom accessible shopping bag and checkout modal with IQD calculations.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem, Language, Product } from '../types/store';
import { formatIQD } from '../utils/formatters';
import { GarmentIllustration } from './GarmentIllustration';

interface CartDrawerModalProps {
  items: CartItem[];
  products: Product[];
  lang: Language;
  t: Record<string, string>;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemove: (productId: string, size: string) => void;
  onCheckout: () => void;
  onClose: () => void;
}

const DELIVERY_IQD = 5000;

export function CartDrawerModal({
  items,
  products,
  lang,
  t,
  onUpdateQty,
  onRemove,
  onCheckout,
  onClose,
}: CartDrawerModalProps) {
  const subtotal = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? product.priceIqd * item.quantity : 0);
  }, 0);

  const total = subtotal > 0 ? subtotal + DELIVERY_IQD : 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md h-full bg-white dark:bg-[#17171a] border-s border-zinc-200 dark:border-white/10 p-5 flex flex-col justify-between shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold">{t.cartTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <ShoppingBag className="w-10 h-10 text-zinc-400 mb-3" />
              <p className="text-sm font-semibold">{t.cartEmpty}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{t.cartEmptySub}</p>
            </div>
          ) : (
            items.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3 flex items-center gap-3"
                >
                  <GarmentIllustration product={product} className="w-14 h-16 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate">
                      {lang === 'ar' ? product.nameAr : product.nameEn}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {item.size} · {formatIQD(product.priceIqd, lang)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.productId, item.size, -1)}
                        className="w-6 h-6 rounded-md bg-zinc-200 dark:bg-white/10 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.productId, item.size, 1)}
                        className="w-6 h-6 rounded-md bg-zinc-200 dark:bg-white/10 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.productId, item.size)}
                    className="p-1.5 text-zinc-400 hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-zinc-200 dark:border-white/10 pt-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">{t.subtotal}</span>
              <span className="font-semibold">{formatIQD(subtotal, lang)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">{t.deliveryFee}</span>
              <span className="font-semibold">{formatIQD(DELIVERY_IQD, lang)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold pt-2 border-t border-zinc-200 dark:border-white/10">
              <span>{t.total}</span>
              <span className="text-amber-500">{formatIQD(total, lang)}</span>
            </div>
            <button
              type="button"
              onClick={onCheckout}
              className="mt-2 w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 text-sm transition cursor-pointer"
            >
              {t.checkout}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
