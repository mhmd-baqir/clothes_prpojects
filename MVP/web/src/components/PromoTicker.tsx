// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file PromoTicker.tsx
 * @description Shopini-inspired luxury announcement bar with smooth marquee animation.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { Sparkles } from 'lucide-react';
import type { Language } from '../types/store';

export function PromoTicker({ lang }: { lang: Language }) {
  const text =
    lang === 'ar'
      ? 'تشكيلة شتاء 2026 · توصيل سريع لجميع محافظات العراق · غرفة قياس ذكية متناسبة مع طولك ووزنك · استبدال مجاني خلال 7 أيام'
      : 'AW26 COLLECTION · EXPRESS DELIVERY ACROSS IRAQ · AI SILHOUETTE FITTING ROOM · 7-DAY FREE EXCHANGE';

  return (
    <div className="bg-amber-600 dark:bg-[#1a1512] border-b border-amber-500/20 text-white text-[11px] font-semibold py-1.5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2 text-center truncate">
        <Sparkles className="w-3.5 h-3.5 text-amber-200 dark:text-amber-400 shrink-0" />
        <span className="truncate">{text}</span>
      </div>
    </div>
  );
}
