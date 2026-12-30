// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file FiltersSidebar.tsx
 * @description Storefront filter controls for category, IQD price ceiling, sale status, and rating.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { RotateCcw } from 'lucide-react';
import type { FilterState, Language, Product } from '../types/store';
import { formatIQD } from '../utils/formatters';

interface FiltersSidebarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  lang: Language;
  t: Record<string, string>;
}

export function FiltersSidebar({ filters, onChange, onReset, lang, t }: FiltersSidebarProps) {
  const categories: { id: 'all' | Product['category']; label: string }[] = [
    { id: 'all', label: t.categoryAll },
    { id: 'outerwear', label: t.categoryOuterwear },
    { id: 'tops', label: t.categoryTops },
    { id: 'bottoms', label: t.categoryBottoms },
    { id: 'footwear', label: t.categoryFootwear },
    { id: 'accessories', label: t.categoryAccessories },
  ];

  return (
    <div className="rounded-2xl bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold">{t.filters}</h3>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{t.resetFilters}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onChange({ ...filters, category: cat.id })}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
              filters.category === cat.id
                ? 'bg-amber-500 text-white'
                : 'bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/10'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-zinc-500 dark:text-zinc-400">{t.maxPrice}</span>
          <span className="font-semibold">{formatIQD(filters.maxPriceIqd, lang)}</span>
        </div>
        <input
          type="range"
          min={50000}
          max={500000}
          step={10000}
          value={filters.maxPriceIqd}
          onChange={(e) => onChange({ ...filters, maxPriceIqd: Number(e.target.value) })}
          className="w-full accent-amber-500 cursor-pointer"
        />
      </div>

      <label className="flex items-center justify-between text-xs cursor-pointer">
        <span className="text-zinc-700 dark:text-zinc-300">{t.onlySale}</span>
        <input
          type="checkbox"
          checked={filters.onlySale}
          onChange={(e) => onChange({ ...filters, onlySale: e.target.checked })}
          className="w-4 h-4 accent-amber-500 rounded"
        />
      </label>
    </div>
  );
}
