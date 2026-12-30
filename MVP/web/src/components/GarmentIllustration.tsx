// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file GarmentIllustration.tsx
 * @description Renders studio product photography or crisp vector studio pieces for virtual catalog items.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import type { Product } from '../types/store';

interface GarmentIllustrationProps {
  product: Product;
  className?: string;
}

export function GarmentIllustration({ product, className = 'w-40 h-44' }: GarmentIllustrationProps) {
  if (product.imageUrl) {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-[#18181b] ${className}`}>
        <img
          src={product.imageUrl}
          alt={product.nameEn}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl" />
      </div>
    );
  }

  const main = product.colorHex;
  const sub = product.secondaryHex ?? product.colorHex;

  return (
    <div className={`relative overflow-hidden rounded-xl bg-gradient-to-b from-[#1f1f24] to-[#141417] flex items-center justify-center p-3 ${className}`}>
      <svg viewBox="0 0 140 160" className="w-full h-full max-h-36 drop-shadow-xl" aria-hidden="true">
        {product.visualType === 'shirt' && (
          <g>
            <path d="M46 22 L94 22 L118 46 L124 112 L104 116 L96 64 L96 140 L44 140 L44 64 L36 116 L16 112 L22 46 Z" fill={main} />
            <path d="M52 22 L70 40 L88 22" fill="none" stroke={sub} strokeWidth="2.5" />
            <line x1="70" y1="40" x2="70" y2="140" stroke={sub} strokeWidth="1.5" />
          </g>
        )}
        {product.visualType === 'hoodie' && (
          <g>
            <path d="M44 28 Q70 12 96 28 L120 48 L124 114 L104 118 L96 66 L96 140 L44 140 L44 66 L36 118 L16 114 L20 48 Z" fill={main} />
            <rect x="52" y="96" width="36" height="24" rx="5" fill={sub} />
          </g>
        )}
        {product.visualType === 'cargo' && (
          <g>
            <path d="M40 18 L100 18 L106 146 L78 146 L70 72 L62 146 L34 146 Z" fill={main} />
            <rect x="35" y="72" width="14" height="24" rx="3" fill={sub} />
            <rect x="91" y="72" width="14" height="24" rx="3" fill={sub} />
          </g>
        )}
        {product.visualType === 'boots' && (
          <g>
            <path d="M42 28 L76 28 L82 96 L112 106 Q118 118 110 124 L36 124 L36 96 Z" fill={main} />
            <rect x="34" y="122" width="78" height="10" rx="3" fill={sub} />
          </g>
        )}
        {product.visualType === 'bag' && (
          <g>
            <path d="M44 48 Q70 14 96 48" fill="none" stroke={sub} strokeWidth="4" />
            <rect x="32" y="48" width="76" height="80" rx="12" fill={main} stroke="#3f3f46" strokeWidth="2" />
            <rect x="60" y="74" width="20" height="8" rx="3" fill={sub} />
          </g>
        )}
      </svg>
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl" />
    </div>
  );
}
