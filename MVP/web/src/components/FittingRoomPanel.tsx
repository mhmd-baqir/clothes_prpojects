// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file FittingRoomPanel.tsx
 * @description AI Fitting Room with live height/weight sliders, proportional mannequin, and body-matched recommendations.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { KeyRound, RotateCcw, ShoppingBag, Sparkles, X } from 'lucide-react';
import { STORE_PRODUCTS } from '../data/products';
import type { CustomerProfile, FittingSlot, Language, Product } from '../types/store';
import { analyzeBodySilhouette, formatIQD, isProductRecommendedForBody } from '../utils/formatters';
import { GarmentIllustration } from './GarmentIllustration';
import { MannequinPreview } from './MannequinPreview';

interface FittingRoomPanelProps {
  equipped: Partial<Record<FittingSlot, Product>>;
  isScanning: boolean;
  profile: CustomerProfile;
  lang: Language;
  t: Record<string, string>;
  onUpdateBody?: (heightCm: number, weightKg: number) => void;
  onTryOn?: (product: Product) => void;
  onRemoveSlot: (slot: FittingSlot) => void;
  onStartOver: () => void;
  onOpenApiKey: () => void;
  onZoom: () => void;
  onAddFullLook?: (items: Product[], size: string) => void;
  onCloseMobile?: () => void;
}

export function FittingRoomPanel({
  equipped, isScanning, profile, lang, t, onUpdateBody, onTryOn,
  onRemoveSlot, onStartOver, onOpenApiKey, onZoom, onAddFullLook, onCloseMobile,
}: FittingRoomPanelProps) {
  const picks = Object.entries(equipped) as [FittingSlot, Product][];
  const analysis = analyzeBodySilhouette(profile.heightCm, profile.weightKg, profile.fitPreference, lang);
  const lookTotal = picks.reduce((sum, [, item]) => sum + item.priceIqd, 0);
  const bodySuggestions = STORE_PRODUCTS.filter((p) => isProductRecommendedForBody(p, analysis.buildKey)).slice(0, 3);

  return (
    <aside className="rounded-2xl bg-white dark:bg-[#141417]/95 backdrop-blur-xl border border-zinc-200 dark:border-white/10 p-4 shadow-2xl space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-bold tracking-tight">{t.fittingRoom}</h2>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{t.fittingHint}</p>
        </div>
        {onCloseMobile && (
          <button type="button" onClick={onCloseMobile} className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer" aria-label={t.close}>
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <MannequinPreview
        equipped={equipped}
        isScanning={isScanning}
        heightCm={profile.heightCm}
        weightKg={profile.weightKg}
        bodyAnalysis={analysis}
        lang={lang}
        onZoom={onZoom}
        zoomLabel={t.zoomPreview}
        scanningLabel={t.aiAnalyzing}
      />

      {onUpdateBody && (
        <div className="rounded-xl bg-zinc-50 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 p-2.5 space-y-2 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-zinc-500 dark:text-zinc-400">{t.heightLabel}</span>
            <span className="font-bold text-amber-500">{profile.heightCm} cm</span>
          </div>
          <input
            type="range" min={150} max={205} value={profile.heightCm}
            onChange={(e) => onUpdateBody(Number(e.target.value), profile.weightKg)}
            className="w-full accent-amber-500 cursor-pointer h-1.5"
          />
          <div className="flex items-center justify-between">
            <span className="text-zinc-500 dark:text-zinc-400">{t.weightLabel}</span>
            <span className="font-bold text-amber-500">{profile.weightKg} kg</span>
          </div>
          <input
            type="range" min={45} max={130} value={profile.weightKg}
            onChange={(e) => onUpdateBody(profile.heightCm, Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-1.5"
          />
        </div>
      )}

      <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 font-semibold">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>{analysis.buildLabel}</span>
        </div>
        <span className="text-xs font-extrabold px-2 py-0.5 rounded-md bg-amber-500 text-white">
          {analysis.recommendedSize} · {analysis.confidence}%
        </span>
      </div>

      {onTryOn && (
        <div>
          <p className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300 mb-1.5">
            {lang === 'ar' ? 'قطع مقترحة لقوامك:' : 'Suggested for your build:'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {bodySuggestions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onTryOn(item)}
                className="px-2 py-1 rounded-lg bg-zinc-100 dark:bg-white/5 hover:bg-amber-500 hover:text-white border border-zinc-200 dark:border-white/10 text-[10px] font-semibold transition cursor-pointer"
              >
                + {lang === 'ar' ? item.nameAr : item.nameEn}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-zinc-700 dark:text-zinc-200">{t.yourPicks}</span>
        <span className="text-zinc-500 dark:text-zinc-400">{picks.length} {t.piecesCount}</span>
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {picks.map(([slot, item]) => (
          <div key={item.id} className="relative rounded-lg bg-zinc-100 dark:bg-[#222226] border border-zinc-200 dark:border-white/10 p-0.5 aspect-square">
            <GarmentIllustration product={item} className="w-full h-full" />
            <button
              type="button" onClick={() => onRemoveSlot(slot)}
              className="absolute -top-1.5 -end-1.5 w-4 h-4 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-red-600 cursor-pointer"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        ))}
      </div>

      {picks.length > 0 && onAddFullLook && (
        <button
          type="button"
          onClick={() => onAddFullLook(picks.map(([, item]) => item), analysis.recommendedSize)}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#d97736] hover:bg-[#c56628] active:scale-[0.98] text-white font-bold py-2 text-xs transition cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'إضافة الإطلالة كاملة' : 'Add Full Look'} · {formatIQD(lookTotal, lang)}</span>
        </button>
      )}

      <div className="pt-2 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between">
        <button type="button" onClick={onOpenApiKey} className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 cursor-pointer">
          <KeyRound className="w-3.5 h-3.5 text-amber-500" />
          <span>{t.yourApiKey}</span>
        </button>
        <button type="button" onClick={onStartOver} className="inline-flex items-center gap-1 text-xs text-amber-500 hover:underline cursor-pointer">
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.startOver}</span>
        </button>
      </div>
    </aside>
  );
}
