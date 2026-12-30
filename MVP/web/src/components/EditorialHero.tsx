// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file EditorialHero.tsx
 * @description 3D perspective split luxury hero with mouse-tracked tilt and Z-depth floating layers.
 * @created 2026-11-23
 * @modified 2026-12-31
 */
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Ruler, Sparkles } from 'lucide-react';
import type { CustomerProfile, Language } from '../types/store';
import { recommendSize } from '../utils/formatters';

interface EditorialHeroProps {
  profile: CustomerProfile;
  lang: Language;
  onEditProfile: () => void;
}

export function EditorialHero({ profile, lang, onEditProfile }: EditorialHeroProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const aiFit = recommendSize(profile.heightCm, profile.weightKg, profile.fitPreference);
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  return (
    <section className="mb-6 grid grid-cols-1 lg:grid-cols-12 gap-4 scene-3d">
      <div
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
        className="lg:col-span-8 preserve-3d transition-transform duration-200 ease-out rounded-2xl bg-gradient-to-br from-zinc-900 via-[#151518] to-[#231811] text-white border border-white/15 p-6 flex items-center justify-between gap-4 relative shadow-2xl"
      >
        <div className="pointer-events-none absolute -top-16 -end-16 w-56 h-56 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="relative space-y-2 max-w-lg" style={{ transform: 'translateZ(36px)' }}>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.22em] uppercase text-amber-400">
            <Sparkles className="w-3 h-3" />
            <span>{lang === 'ar' ? 'تجربة تسوق ثلاثية الأبعاد · 3D ATELIER' : '3D VIRTUAL ATELIER · AW26'}</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
            {lang === 'ar'
              ? 'أناقة ثلاثية الأبعاد تُفصَّل على قياساتك'
              : '3D Luxury Outerwear Fitted to Your Body'}
          </h2>
          <p className="text-xs text-zinc-300">
            {lang === 'ar'
              ? 'حرّك المؤشر لاستكشاف العمق، ودوّر المانيكان 3D داخل غرفة القياس لتجربة كل قطعة بواقعية.'
              : 'Move your cursor for live 3D depth and rotate the studio mannequin in 3D space.'}
          </p>
        </div>

        <img
          src="/images/puffer-army.jpg"
          alt="Featured Jacket"
          style={{ transform: 'translateZ(56px) rotateY(-10deg)' }}
          className="hidden sm:block w-32 h-36 rounded-xl object-cover border border-white/20 shadow-[0_20px_35px_rgba(0,0,0,0.6)] shrink-0 transition-transform duration-300"
        />
      </div>

      <button
        type="button"
        onClick={onEditProfile}
        className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#141417] border border-zinc-200 dark:border-white/10 hover:border-amber-500/50 hover:-translate-y-1 p-5 flex flex-col justify-between text-start transition duration-300 cursor-pointer shadow-xl"
      >
        <div className="flex items-center justify-between w-full">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-500">
            <Ruler className="w-4 h-4" />
            <span>{lang === 'ar' ? 'ملف قياساتك الذكي' : 'Your AI Body Fit'}</span>
          </span>
          <Arrow className="w-4 h-4 text-zinc-400" />
        </div>
        <div className="my-2">
          <p className="text-2xl font-extrabold">
            {profile.heightCm} <span className="text-xs font-normal text-zinc-400">cm</span> · {profile.weightKg}{' '}
            <span className="text-xs font-normal text-zinc-400">kg</span>
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            {lang === 'ar' ? `المقاس المقترح: ${aiFit.size} (${aiFit.confidence}% تطابق)` : `AI Size: ${aiFit.size} (${aiFit.confidence}% match)`}
          </p>
        </div>
      </button>
    </section>
  );
}
