// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file QuickModals.tsx
 * @description Custom accessible dialogs for Search (Cmd+K), AI API Key, and Mannequin Zoom preview.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useState } from 'react';
import { KeyRound, Search, X } from 'lucide-react';
import type { CustomerProfile, FittingSlot, Language, Product } from '../types/store';
import { formatIQD } from '../utils/formatters';
import { GarmentIllustration } from './GarmentIllustration';
import { MannequinPreview } from './MannequinPreview';

export function SearchModal({
  products,
  lang,
  t,
  onSelectProduct,
  onClose,
}: {
  products: Product[];
  lang: Language;
  t: Record<string, string>;
  onSelectProduct: (p: Product) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const filtered = products.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.nameAr.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q) ||
      p.colorNameAr.toLowerCase().includes(q) ||
      p.colorNameEn.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-lg rounded-[10px] bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-4 shadow-2xl"
      >
        <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-white/10 pb-3">
          <Search className="w-4 h-4 text-amber-500" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-3 max-h-72 overflow-y-auto space-y-1.5">
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                onSelectProduct(p);
                onClose();
              }}
              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/5 text-start cursor-pointer"
            >
              <GarmentIllustration product={p} className="w-10 h-10 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate">{lang === 'ar' ? p.nameAr : p.nameEn}</p>
                <p className="text-[11px] text-amber-500">{formatIQD(p.priceIqd, lang)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ApiKeyModal({
  currentKey,
  t,
  onSave,
  onClose,
}: {
  currentKey: string;
  t: Record<string, string>;
  onSave: (key: string) => void;
  onClose: () => void;
}) {
  const [val, setVal] = useState(currentKey);
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-[10px] bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-5 shadow-2xl space-y-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-bold">{t.apiKeyTitle}</h3>
          </div>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.apiKeyDesc}</p>
        <input
          type="password"
          dir="ltr"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="AIza..."
          className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
        />
        <button
          type="button"
          onClick={() => {
            onSave(val);
            onClose();
          }}
          className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 text-xs cursor-pointer"
        >
          {t.saveKey}
        </button>
      </div>
    </div>
  );
}

export function ZoomPreviewModal({
  equipped,
  profile,
  t,
  onClose,
}: {
  equipped: Partial<Record<FittingSlot, Product>>;
  profile: CustomerProfile;
  t: Record<string, string>;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#17171a] p-4 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute top-3 end-3 z-30 p-1.5 rounded-full bg-black/60 text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <MannequinPreview
          equipped={equipped}
          isScanning={false}
          heightCm={profile.heightCm}
          weightKg={profile.weightKg}
          onZoom={onClose}
          zoomLabel={t.close}
          scanningLabel={t.aiAnalyzing}
        />
      </div>
    </div>
  );
}
