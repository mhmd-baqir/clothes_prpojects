// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file MobileFittingView.tsx
 * @description Mobile-first AI Fitting Room view with photorealistic studio mannequin and AI size indicator.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { RotateCcw, Sparkles, X } from 'lucide-react';
import { getAiSize, type Language, type MobileProduct } from '../data/mobileCatalog';

interface MobileFittingViewProps {
  equipped: Partial<Record<MobileProduct['slot'], MobileProduct>>;
  heightCm: number;
  weightKg: number;
  lang: Language;
  t: Record<string, string>;
  onRemoveSlot: (slot: MobileProduct['slot']) => void;
  onStartOver: () => void;
}

export function MobileFittingView({
  equipped,
  heightCm,
  weightKg,
  lang,
  t,
  onRemoveSlot,
  onStartOver,
}: MobileFittingViewProps) {
  const aiSize = getAiSize(heightCm, weightKg);
  const picks = Object.entries(equipped) as [MobileProduct['slot'], MobileProduct][];
  const outerwear = equipped.outerwear;
  const mannequinSrc = outerwear?.mannequinImageUrl ?? '/images/mannequin-base.jpg';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold">{t.fittingTitle}</h2>
        <button
          type="button"
          onClick={onStartOver}
          className="inline-flex items-center gap-1 text-xs text-amber-500 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.startOver}</span>
        </button>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-[#cfcdc5] aspect-[3/4]">
        <img
          key={mannequinSrc}
          src={mannequinSrc}
          alt="Mobile AI Fitting Room Mannequin"
          className="w-full h-full object-cover object-top animate-mobile-garment"
        />
        {outerwear && !outerwear.mannequinImageUrl && (
          <div className="absolute top-2.5 start-2.5 rounded-xl bg-black/75 backdrop-blur p-1.5 flex items-center gap-2 border border-white/15">
            <img src={outerwear.imageUrl} alt={outerwear.nameEn} className="w-8 h-8 rounded-lg object-cover" />
            <span className="text-[10px] text-white font-semibold pe-1">{lang === 'ar' ? outerwear.nameAr : outerwear.nameEn}</span>
          </div>
        )}
      </div>

      <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 flex items-center justify-between text-xs">
        <span className="flex items-center gap-1.5 text-amber-500 font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          {t.aiFit}
        </span>
        <span className="font-extrabold px-2 py-0.5 rounded bg-amber-500 text-white">{aiSize}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {picks.map(([slot, item]) => (
          <span
            key={item.id}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-white/10 text-[11px] font-medium"
          >
            <span>{lang === 'ar' ? item.nameAr : item.nameEn}</span>
            <button type="button" onClick={() => onRemoveSlot(slot)} className="cursor-pointer">
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
