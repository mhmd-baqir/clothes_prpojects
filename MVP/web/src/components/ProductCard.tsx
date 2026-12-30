// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file ProductCard.tsx
 * @description Interactive 3D tilt product card with Z-depth pop-out image, hover Add to Bag bar, and AI Match badge.
 * @created 2026-11-23
 * @modified 2026-12-31
 */
import { useState } from 'react';
import { Check, Heart, ShoppingBag, Shirt, Sparkles, Star } from 'lucide-react';
import type { Language, Product } from '../types/store';
import { formatIQD } from '../utils/formatters';
import { GarmentIllustration } from './GarmentIllustration';

interface ProductCardProps {
  product: Product;
  lang: Language;
  t: Record<string, string>;
  isWishlisted: boolean;
  isEquipped: boolean;
  isBodyMatch?: boolean;
  onToggleWishlist: (id: string) => void;
  onTryOn: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onInspect: (product: Product) => void;
}

export function ProductCard({
  product, lang, t, isWishlisted, isEquipped, isBodyMatch = false,
  onToggleWishlist, onTryOn, onQuickAdd, onInspect,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const title = lang === 'ar' ? product.nameAr : product.nameEn;

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  const handleBagClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <div className="scene-3d">
      <article
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
        className="group preserve-3d relative rounded-2xl bg-white dark:bg-[#141417] border border-zinc-200 dark:border-white/[0.08] p-3.5 flex flex-col justify-between transition duration-200 ease-out hover:border-amber-500/50 hover:shadow-[0_24px_48px_rgba(0,0,0,0.35)]"
      >
        <div className="relative overflow-hidden rounded-xl" style={{ transform: 'translateZ(20px)' }}>
          <div className="absolute top-2 start-2 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={t.wishlist}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition active:scale-90 cursor-pointer backdrop-blur-md ${
                isWishlisted
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-500'
                  : 'bg-black/45 border-white/15 text-white hover:text-rose-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => onTryOn(product)}
              aria-label={t.tryOn}
              title={t.tryOn}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition active:scale-90 cursor-pointer backdrop-blur-md ${
                isEquipped
                  ? 'bg-[#d97736] border-[#d97736] text-white shadow-md shadow-amber-600/30'
                  : 'bg-black/45 border-white/15 text-white hover:bg-[#d97736] hover:border-[#d97736]'
              }`}
            >
              <Shirt className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute top-2 end-2 z-10 flex flex-col items-end gap-1">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-black/55 text-white backdrop-blur-md">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
            </span>
            {isBodyMatch && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white shadow">
                <Sparkles className="w-2.5 h-2.5" />
                <span>{lang === 'ar' ? 'مقترح لقوامك' : 'AI Match'}</span>
              </span>
            )}
          </div>

          <button type="button" onClick={() => onInspect(product)} className="w-full block cursor-pointer focus:outline-none">
            <GarmentIllustration product={product} className="w-full h-52 transition-transform duration-500 group-hover:scale-105" />
          </button>

          <button
            type="button"
            onClick={handleBagClick}
            className={`absolute inset-x-0 bottom-0 z-10 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${
              justAdded
                ? 'bg-emerald-600 text-white translate-y-0 opacity-100'
                : 'bg-zinc-900/90 hover:bg-[#d97736] text-white translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
            }`}
          >
            {justAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
            <span>{justAdded ? (lang === 'ar' ? 'تمت الإضافة' : 'Added') : t.addToBag}</span>
          </button>
        </div>

        <div className="pt-3 flex items-end justify-between gap-2" style={{ transform: 'translateZ(12px)' }}>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-white/20" style={{ backgroundColor: product.colorHex }} />
              <button
                type="button"
                onClick={() => onInspect(product)}
                className="text-start text-sm font-semibold text-zinc-800 dark:text-zinc-100 truncate block w-full hover:text-amber-500 transition cursor-pointer"
              >
                {title}
              </button>
            </div>

            <div className="mt-1 flex items-center flex-wrap gap-2">
              <span className="text-sm font-bold text-amber-600 dark:text-amber-400">
                {formatIQD(product.priceIqd, lang)}
              </span>
              {product.originalPriceIqd && (
                <span className="text-xs line-through text-zinc-400">
                  {formatIQD(product.originalPriceIqd, lang)}
                </span>
              )}
              {product.isSale && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  {t.saleBadge}
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
