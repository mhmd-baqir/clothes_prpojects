// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file formatters.ts
 * @description Currency (IQD), Iraqi phone (+964) validation, and AI body-silhouette recommendation engine.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import type { FitPreference, Language, Product } from '../types/store';

export type BodyBuildKey = 'slim-tall' | 'athletic' | 'broad' | 'compact' | 'balanced';

export interface BodyAnalysis {
  bmi: number;
  buildKey: BodyBuildKey;
  buildLabel: string;
  chestCm: number;
  waistCm: number;
  recommendedSize: string;
  confidence: number;
}

export function formatIQD(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat('en-US').format(amount);
  return lang === 'ar' ? `${formatted} د.ع` : `${formatted} IQD`;
}

export function normalizeIraqiPhoneDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function validateIraqiPhone(raw: string): boolean {
  const digits = normalizeIraqiPhoneDigits(raw);
  if (digits.startsWith('964')) {
    const local = digits.slice(3);
    return local.length === 10 || (local.startsWith('0') && local.length === 11);
  }
  return (digits.startsWith('07') && digits.length === 11) || (digits.startsWith('7') && digits.length === 10);
}

export function recommendSize(
  heightCm: number,
  weightKg: number,
  fitPreference: FitPreference
): { size: string; confidence: number } {
  const bmi = weightKg / Math.pow(Math.max(heightCm, 120) / 100, 2);
  let score = 0;

  if (heightCm < 168 && weightKg < 64) score = 0;
  else if (heightCm < 176 && weightKg < 76) score = 1;
  else if (heightCm < 184 && weightKg < 90) score = 2;
  else score = 3;

  if (bmi > 27 && score < 3) score += 1;
  if (fitPreference === 'oversized' && score < 3) score += 1;
  if (fitPreference === 'slim' && score > 0 && bmi < 23) score -= 1;

  const sizes = ['S', 'M', 'L', 'XL'];
  return { size: sizes[Math.min(Math.max(score, 0), 3)], confidence: 95 };
}

export function analyzeBodySilhouette(
  heightCm: number,
  weightKg: number,
  fitPreference: FitPreference,
  lang: Language
): BodyAnalysis {
  const bmi = Number((weightKg / Math.pow(Math.max(heightCm, 120) / 100, 2)).toFixed(1));
  const { size, confidence } = recommendSize(heightCm, weightKg, fitPreference);
  const chestCm = Math.round(76 + (weightKg - 50) * 0.65 + (heightCm - 165) * 0.15);
  const waistCm = Math.round(66 + (weightKg - 50) * 0.62);

  let buildKey: BodyBuildKey = 'balanced';
  if (heightCm >= 180 && bmi < 23) buildKey = 'slim-tall';
  else if (bmi >= 26.5) buildKey = 'broad';
  else if (heightCm < 170 && bmi < 24.5) buildKey = 'compact';
  else if (bmi >= 22.5 && bmi < 26.5) buildKey = 'athletic';

  const labels: Record<BodyBuildKey, { ar: string; en: string }> = {
    'slim-tall': { ar: 'طويل ونحيف', en: 'Tall & Lean' },
    athletic: { ar: 'رياضي متناسق', en: 'Athletic Fit' },
    broad: { ar: 'عريض المنكبين', en: 'Broad Build' },
    compact: { ar: 'متناسق مدمج', en: 'Compact Balanced' },
    balanced: { ar: 'قوام متوازن', en: 'Balanced Silhouette' },
  };

  return {
    bmi,
    buildKey,
    buildLabel: labels[buildKey][lang],
    chestCm,
    waistCm,
    recommendedSize: size,
    confidence,
  };
}

export function isProductRecommendedForBody(product: Product, buildKey: BodyBuildKey): boolean {
  const cut = product.cutTag ?? 'balanced';
  if (buildKey === 'slim-tall') return cut === 'elongating' || cut === 'relaxed';
  if (buildKey === 'broad') return cut === 'structured' || cut === 'elongating';
  if (buildKey === 'compact') return cut === 'structured' || cut === 'balanced';
  if (buildKey === 'athletic') return cut === 'structured' || cut === 'balanced';
  return cut === 'balanced' || cut === 'elongating';
}
