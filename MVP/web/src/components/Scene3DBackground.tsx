// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file Scene3DBackground.tsx
 * @description Ambient 3D floating geometric shapes (rotating 3D cube, orbital rings, glass prism) for full-site 3D depth.
 * @created 2026-12-31
 * @modified 2026-12-31
 */

export function Scene3DBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden scene-3d" aria-hidden="true">
      {/* 3D Rotating Wireframe Cube (top-end) */}
      <div className="hidden md:block absolute top-28 end-12 w-24 h-24 preserve-3d animate-cube-3d opacity-35 dark:opacity-45">
        <div className="cube-face cube-front" />
        <div className="cube-face cube-back" />
        <div className="cube-face cube-right" />
        <div className="cube-face cube-left" />
        <div className="cube-face cube-top" />
        <div className="cube-face cube-bottom" />
      </div>

      {/* 3D Orbital Halo Ring (bottom-start) */}
      <div className="hidden md:block absolute bottom-20 start-10 w-40 h-40 preserve-3d animate-ring-3d opacity-30 dark:opacity-40">
        <div className="w-full h-full rounded-full border-2 border-amber-500/40 shadow-[0_0_40px_rgba(217,119,54,0.25)]" />
        <div
          className="absolute inset-4 rounded-full border border-dashed border-amber-400/50"
          style={{ transform: 'rotateX(65deg) rotateY(25deg)' }}
        />
      </div>

      {/* Floating 3D Glass Diamond */}
      <div
        className="hidden lg:block absolute top-1/2 start-1/3 w-16 h-16 rounded-2xl border border-amber-500/25 bg-amber-500/5 backdrop-blur-sm animate-float-3d opacity-40"
      />
    </div>
  );
}
