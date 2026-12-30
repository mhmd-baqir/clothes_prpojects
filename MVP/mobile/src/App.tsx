// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file App.tsx
 * @description Mobile-first prototype shell simulating the Flutter customer application with studio photography.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useEffect, useState } from 'react';
import { Globe, Moon, Shirt, ShoppingBag, Star, Store, Sun, User } from 'lucide-react';
import { MobileFittingView } from './components/MobileFittingView';
import { formatIqd, MOBILE_PRODUCTS, mobileText, type Language, type MobileProduct, type MobileTab } from './data/mobileCatalog';

export function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState<MobileTab>('shop');
  const [equipped, setEquipped] = useState<Partial<Record<MobileProduct['slot'], MobileProduct>>>({
    outerwear: MOBILE_PRODUCTS[1],
    bottom: MOBILE_PRODUCTS[5],
  });
  const [bag, setBag] = useState<MobileProduct[]>([MOBILE_PRODUCTS[1]]);
  const [heightCm, setHeightCm] = useState(178);
  const [weightKg, setWeightKg] = useState(76);
  const [phone, setPhone] = useState('07701234567');
  const [banner, setBanner] = useState('');

  const t = mobileText[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const notify = (msg: string) => {
    setBanner(msg);
    setTimeout(() => setBanner(''), 2500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-0 sm:p-6">
      <div className="w-full sm:max-w-[400px] min-h-screen sm:min-h-[760px] sm:max-h-[820px] sm:rounded-[34px] sm:border-[6px] sm:border-zinc-800 bg-white dark:bg-[#141417] shadow-2xl flex flex-col overflow-hidden">
        <header className="px-4 h-14 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between shrink-0">
          <span className="font-extrabold tracking-[0.25em] text-sm">{t.brand}</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-100 dark:bg-white/5 text-[11px] font-bold cursor-pointer"
            >
              <Globe className="w-3 h-3 text-amber-500" />
              <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="p-1.5 rounded-lg bg-zinc-100 dark:bg-white/5 cursor-pointer"
            >
              {dark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </header>

        {banner && (
          <div className="bg-emerald-600 text-white text-center text-xs font-bold py-1.5 px-3">
            {banner}
          </div>
        )}

        <main className="flex-1 overflow-y-auto p-4">
          {tab === 'shop' && (
            <div className="space-y-3">
              <h1 className="text-base font-extrabold">{t.newArrivals}</h1>
              <div className="grid grid-cols-2 gap-3">
                {MOBILE_PRODUCTS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-zinc-50 dark:bg-[#1c1c20] border border-zinc-200 dark:border-white/10 p-2.5 flex flex-col justify-between gap-2"
                  >
                    <div className="relative overflow-hidden rounded-xl bg-[#18181b] aspect-square">
                      <img
                        src={item.imageUrl}
                        alt={item.nameEn}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-1.5 end-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-bold">
                        <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                        {item.rating}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-bold line-clamp-1">{lang === 'ar' ? item.nameAr : item.nameEn}</p>
                      <p className="text-xs font-extrabold text-amber-500 mt-0.5">{formatIqd(item.priceIqd, lang)}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEquipped((prev) => ({ ...prev, [item.slot]: item }));
                          setTab('fitting');
                        }}
                        className="flex-1 py-1.5 rounded-lg bg-[#d97736] text-white text-[11px] font-bold cursor-pointer"
                      >
                        {t.tryOn}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBag((b) => [...b, item])}
                        className="flex-1 py-1.5 rounded-lg bg-zinc-200 dark:bg-white/10 text-[11px] font-bold cursor-pointer"
                      >
                        {t.addToBag}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'fitting' && (
            <MobileFittingView
              equipped={equipped}
              heightCm={heightCm}
              weightKg={weightKg}
              lang={lang}
              t={t}
              onRemoveSlot={(slot) => setEquipped((p) => { const n = { ...p }; delete n[slot]; return n; })}
              onStartOver={() => setEquipped({})}
            />
          )}

          {tab === 'bag' && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold">{t.tabBag}</h2>
              {bag.length === 0 ? (
                <p className="text-xs text-zinc-500 py-10 text-center">{t.bagEmpty}</p>
              ) : (
                <>
                  {bag.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="rounded-xl bg-zinc-100 dark:bg-white/5 p-3 flex justify-between text-xs">
                      <span className="font-bold">{lang === 'ar' ? item.nameAr : item.nameEn}</span>
                      <span className="text-amber-500 font-bold">{formatIqd(item.priceIqd, lang)}</span>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setBag([]);
                      notify(t.orderSuccess);
                    }}
                    className="w-full rounded-xl bg-amber-500 text-white font-bold py-2.5 text-xs cursor-pointer"
                  >
                    {t.checkout}
                  </button>
                </>
              )}
            </div>
          )}

          {tab === 'profile' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                notify(t.saved);
              }}
              className="space-y-3"
            >
              <h2 className="text-sm font-bold">{t.profileTitle}</h2>
              <div>
                <label className="block text-xs mb-1">{t.phone}</label>
                <input
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
                  className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs mb-1">{t.height}</label>
                  <input
                    type="number"
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">{t.weight}</label>
                  <input
                    type="number"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-500 text-white font-bold py-2.5 text-xs cursor-pointer"
              >
                {t.save}
              </button>
            </form>
          )}
        </main>

        <nav className="h-14 border-t border-zinc-200 dark:border-white/10 grid grid-cols-4 shrink-0">
          {[
            { id: 'shop' as MobileTab, label: t.tabShop, icon: Store },
            { id: 'fitting' as MobileTab, label: t.tabFitting, icon: Shirt },
            { id: 'bag' as MobileTab, label: `${t.tabBag} (${bag.length})`, icon: ShoppingBag },
            { id: 'profile' as MobileTab, label: t.tabProfile, icon: User },
          ].map((nav) => {
            const Icon = nav.icon;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => setTab(nav.id)}
                className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer ${
                  tab === nav.id ? 'text-amber-500' : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{nav.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
export default App;
