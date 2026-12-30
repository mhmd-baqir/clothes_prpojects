// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file ProductsPanel.tsx
 * @description Product catalog & stock management panel gated by RBAC permissions.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useState } from 'react';
import { Lock, Minus, Plus, PackagePlus, X } from 'lucide-react';
import type { InventoryProduct, Language } from '../types/dashboard';

interface ProductsPanelProps {
  products: InventoryProduct[];
  canManageProducts: boolean;
  canManageInventory: boolean;
  lang: Language;
  t: Record<string, string>;
  onAdjustStock: (id: string, delta: number) => void;
  onAddProduct: (product: InventoryProduct) => void;
}

export function ProductsPanel({
  products,
  canManageProducts,
  canManageInventory,
  lang,
  t,
  onAdjustStock,
  onAddProduct,
}: ProductsPanelProps) {
  const [openAdd, setOpenAdd] = useState(false);
  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [priceIqd, setPriceIqd] = useState(125000);
  const [stock, setStock] = useState(10);

  const formatIqd = (n: number) => `${new Intl.NumberFormat('en-US').format(n)} ${t.iqd}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProduct({
      id: `prod-${Date.now()}`,
      nameAr: nameAr.trim(),
      nameEn: nameEn.trim() || nameAr.trim(),
      categoryAr: 'أزياء',
      categoryEn: 'Apparel',
      priceIqd,
      stock,
      isSale: false,
    });
    setNameAr('');
    setNameEn('');
    setOpenAdd(false);
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold">{t.productsTitle}</h2>
        {canManageProducts ? (
          <button
            type="button"
            onClick={() => setOpenAdd(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
          >
            <PackagePlus className="w-4 h-4" />
            <span>{t.addProduct}</span>
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
            <Lock className="w-3.5 h-3.5" />
            <span>{t.noPermission}</span>
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {products.map((item) => (
          <div
            key={item.id}
            className="rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 p-4 flex flex-col justify-between gap-3"
          >
            <div>
              <p className="text-sm font-bold">{lang === 'ar' ? item.nameAr : item.nameEn}</p>
              <p className="text-xs text-amber-500 font-semibold mt-1">{formatIqd(item.priceIqd)}</p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-white/10">
              <span className={`text-xs font-bold ${item.stock <= 6 ? 'text-rose-500' : 'text-zinc-500 dark:text-zinc-400'}`}>
                {t.stock}: {item.stock}
              </span>
              {canManageInventory && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onAdjustStock(item.id, -1)}
                    className="w-7 h-7 rounded-lg bg-zinc-200 dark:bg-white/10 flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onAdjustStock(item.id, 1)}
                    className="w-7 h-7 rounded-lg bg-zinc-200 dark:bg-white/10 flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {openAdd && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmit}
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-[10px] bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold">{t.addProduct}</h3>
              <button type="button" onClick={() => setOpenAdd(false)} className="cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs mb-1">{t.productNameAr}</label>
              <input
                required
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 border-s-4 border-s-amber-500 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs mb-1">{t.productNameEn}</label>
              <input
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs mb-1">{t.priceIqd}</label>
                <input
                  type="number"
                  min={1000}
                  step={1000}
                  value={priceIqd}
                  onChange={(e) => setPriceIqd(Number(e.target.value))}
                  className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">{t.stock}</label>
                <input
                  type="number"
                  min={0}
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold py-2.5 text-xs cursor-pointer"
            >
              {t.addProduct}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
