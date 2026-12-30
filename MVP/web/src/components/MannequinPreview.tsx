// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file MannequinPreview.tsx
 * @description Interactive 3D Fitting Room stage with perspective rotation, auto-orbit, and layered garments.
 * @created 2026-11-23
 * @modified 2026-12-31
 */
import { useState } from 'react';
import { Maximize2, Orbit, Rotate3d, Sparkles } from 'lucide-react';
import type { FittingSlot, Language, Product } from '../types/store';
import type { BodyAnalysis } from '../utils/formatters';

interface MannequinPreviewProps {
  equipped: Partial<Record<FittingSlot, Product>>;
  isScanning: boolean;
  heightCm: number;
  weightKg: number;
  bodyAnalysis?: BodyAnalysis;
  lang?: Language;
  onZoom: () => void;
  zoomLabel: string;
  scanningLabel: string;
}

export function MannequinPreview({
  equipped, isScanning, heightCm, weightKg, bodyAnalysis, lang = 'ar', onZoom, zoomLabel, scanningLabel,
}: MannequinPreviewProps) {
  const [yaw, setYaw] = useState(0);
  const [autoOrbit, setAutoOrbit] = useState(true);

  const widthFactor = Math.min(Math.max(0.9 + (weightKg - 70) * 0.004, 0.85), 1.16);
  const heightFactor = Math.min(Math.max(0.94 + (heightCm - 175) * 0.003, 0.88), 1.08);

  const outerwear = equipped.outerwear;
  const top = equipped.top;
  const bottom = equipped.bottom;
  const footwear = equipped.footwear;
  const headwear = equipped.headwear;

  const useDedicatedPhoto = Boolean(outerwear?.mannequinImageUrl && !top && !bottom);
  const mannequinSrc = useDedicatedPhoto ? outerwear!.mannequinImageUrl! : '/images/mannequin-base.jpg';

  return (
    <div className="space-y-2">
      <div className="scene-3d relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#d8d6cf] via-[#cfcdc5] to-[#b5b2a8] border border-black/10 dark:border-white/10 aspect-[3/4] flex items-center justify-center shadow-inner">
        <div
          className={`relative w-full h-full preserve-3d transition-transform duration-300 ease-out ${autoOrbit ? 'animate-3d-orbit' : ''}`}
          style={{
            transform: autoOrbit
              ? `scale(${widthFactor}, ${heightFactor})`
              : `scale(${widthFactor}, ${heightFactor}) rotateY(${yaw}deg) rotateX(2deg)`,
          }}
        >
          <img
            key={mannequinSrc}
            src={mannequinSrc}
            alt="AI Fitting Room Mannequin"
            style={{ transform: 'translateZ(12px)' }}
            className="w-full h-full object-cover object-top animate-garment-in"
          />

          {!useDedicatedPhoto && (
            <svg
              viewBox="0 0 300 400"
              style={{ transform: 'translateZ(26px)' }}
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="xMidYMin slice"
            >
              <defs>
                <filter id="garmentShadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodOpacity="0.32" />
                </filter>
              </defs>

              {bottom && (
                <g key={bottom.id} className="animate-garment-in" filter="url(#garmentShadow)">
                  <path d="M114 214 L186 214 L190 356 L158 356 L150 264 L142 356 L110 356 Z" fill={bottom.colorHex} />
                  {bottom.visualType === 'cargo' && (
                    <>
                      <rect x="109" y="272" width="14" height="28" rx="3" fill={bottom.secondaryHex} />
                      <rect x="177" y="272" width="14" height="28" rx="3" fill={bottom.secondaryHex} />
                    </>
                  )}
                </g>
              )}

              {footwear && (
                <g key={footwear.id} className="animate-garment-in" filter="url(#garmentShadow)">
                  <rect x="108" y="346" width="32" height={footwear.visualType === 'boots' ? 24 : 16} rx="6" fill={footwear.colorHex} stroke={footwear.secondaryHex} strokeWidth="2" />
                  <rect x="160" y="346" width="32" height={footwear.visualType === 'boots' ? 24 : 16} rx="6" fill={footwear.colorHex} stroke={footwear.secondaryHex} strokeWidth="2" />
                </g>
              )}

              {top && (
                <g key={top.id} className="animate-garment-in" filter="url(#garmentShadow)">
                  <path d="M106 94 Q150 104 194 94 L216 122 L212 204 L194 206 L188 134 L186 218 L114 218 L112 134 L106 206 L88 204 L84 122 Z" fill={top.colorHex} />
                  {top.visualType === 'shirt' && <line x1="150" y1="102" x2="150" y2="218" stroke={top.secondaryHex} strokeWidth="2" />}
                  {top.visualType === 'hoodie' && <rect x="128" y="166" width="44" height="28" rx="6" fill={top.secondaryHex} opacity="0.85" />}
                </g>
              )}

              {outerwear && (
                <g key={outerwear.id} className="animate-garment-in" filter="url(#garmentShadow)">
                  <path
                    d={
                      outerwear.visualType === 'trench'
                        ? 'M102 90 L198 90 L220 124 L214 208 L194 210 L190 132 L190 296 L110 296 L110 132 L106 210 L86 208 L80 124 Z'
                        : 'M102 90 L198 90 L220 122 L214 206 L194 208 L188 132 L188 222 L112 222 L112 132 L106 208 L86 206 L80 122 Z'
                    }
                    fill={outerwear.colorHex}
                  />
                  <line x1="150" y1="96" x2="150" y2={outerwear.visualType === 'trench' ? 294 : 220} stroke={outerwear.visualType === 'biker' ? '#a1a1aa' : '#18181b'} strokeWidth="2" opacity="0.65" />
                  {outerwear.visualType === 'puffer' &&
                    [122, 146, 170, 194].map((y) => (
                      <path key={y} d={`M112 ${y} Q150 ${y + 5} 188 ${y}`} stroke={outerwear.secondaryHex} strokeWidth="2.5" fill="none" />
                    ))}
                  {outerwear.visualType === 'bomber' && <path d="M132 90 L150 110 L168 90 Z" fill={outerwear.secondaryHex} />}
                </g>
              )}

              {headwear && headwear.visualType === 'cap' && (
                <g key={headwear.id} className="animate-garment-in" filter="url(#garmentShadow)">
                  <path d="M126 42 Q130 20 150 20 Q170 20 174 42 Z" fill={headwear.colorHex} />
                  <path d="M124 42 Q150 48 182 44 Q154 36 124 42 Z" fill={headwear.secondaryHex} />
                </g>
              )}
              {headwear && headwear.visualType === 'bag' && (
                <g key={headwear.id} className="animate-garment-in" filter="url(#garmentShadow)">
                  <line x1="120" y1="96" x2="178" y2="196" stroke="#18181b" strokeWidth="5" />
                  <rect x="164" y="184" width="32" height="36" rx="6" fill={headwear.colorHex} stroke={headwear.secondaryHex} strokeWidth="1.5" />
                </g>
              )}
            </svg>
          )}
        </div>

        {/* 3D Pedestal ring */}
        <div className="pointer-events-none absolute bottom-2 inset-x-10 h-4 rounded-full bg-black/20 blur-md" />

        {bodyAnalysis && (
          <div className="absolute top-2.5 end-2.5 z-10 rounded-xl bg-black/75 backdrop-blur-md px-2.5 py-1.5 text-[10px] text-white border border-white/15 space-y-0.5">
            <p className="font-bold text-amber-400">{bodyAnalysis.buildLabel}</p>
            <p className="text-zinc-200">
              {lang === 'ar'
                ? `الصدر ${bodyAnalysis.chestCm} سم · الخصر ${bodyAnalysis.waistCm} سم`
                : `Chest ${bodyAnalysis.chestCm} · Waist ${bodyAnalysis.waistCm} cm`}
            </p>
          </div>
        )}

        {isScanning && (
          <div className="absolute inset-0 z-20 pointer-events-none bg-black/15">
            <div className="h-14 w-full bg-gradient-to-b from-transparent via-amber-400/55 to-transparent animate-ai-scan" />
            <div className="absolute bottom-3 inset-x-3 rounded-full bg-black/80 text-white text-xs px-3 py-1.5 flex items-center justify-center gap-1.5 backdrop-blur">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{scanningLabel}</span>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onZoom}
          aria-label={zoomLabel}
          className="absolute bottom-3 end-3 z-20 w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition cursor-pointer backdrop-blur-sm"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Interactive 3D rotation controls */}
      <div className="flex items-center gap-2 rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 px-2.5 py-1.5 text-[11px]">
        <Rotate3d className="w-4 h-4 text-amber-500 shrink-0" />
        <input
          type="range"
          min={-38}
          max={38}
          value={yaw}
          onChange={(e) => {
            setAutoOrbit(false);
            setYaw(Number(e.target.value));
          }}
          aria-label="3D rotation angle"
          className="flex-1 accent-amber-500 cursor-pointer h-1.5"
        />
        <button
          type="button"
          onClick={() => setAutoOrbit((o) => !o)}
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-bold cursor-pointer ${
            autoOrbit ? 'bg-amber-500 text-white' : 'bg-zinc-200 dark:bg-white/10'
          }`}
        >
          <Orbit className="w-3 h-3" />
          <span>3D</span>
        </button>
      </div>
    </div>
  );
}
