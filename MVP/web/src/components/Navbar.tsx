// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file Navbar.tsx
 * @description 3D-elevated storefront header with navigation, AR/EN switcher, Dark/Light toggle, Search, Profile, and Cart.
 * @created 2026-11-23
 * @modified 2026-12-31
 */
import { Globe, Moon, Search, ShoppingBag, Sun, User } from 'lucide-react';
import type { Language, NavTab, ThemeMode } from '../types/store';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  lang: Language;
  onToggleLang: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  cartCount: number;
  onOpenSearch: () => void;
  onOpenProfile: () => void;
  onOpenCart: () => void;
  t: Record<string, string>;
}

export function Navbar({
  activeTab, onSelectTab, lang, onToggleLang, theme, onToggleTheme,
  cartCount, onOpenSearch, onOpenProfile, onOpenCart, t,
}: NavbarProps) {
  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'shop', label: t.navShop },
    { id: 'new-arrivals', label: t.navNewArrivals },
    { id: 'sale', label: t.navSale },
  ];

  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/80 dark:bg-[#101014]/80 border-b border-zinc-200 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <nav className="hidden md:flex items-center gap-2" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`nav-${item.id}`}
              onClick={() => onSelectTab(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wider transition duration-200 hover:-translate-y-0.5 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="text-lg font-extrabold tracking-[0.28em] text-zinc-900 dark:text-white px-3 py-1 rounded-xl bg-gradient-to-b from-white/10 to-transparent border border-black/5 dark:border-white/10 shadow-sm hover:scale-105 transition cursor-pointer"
        >
          {t.brand}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-testid="toggle-lang"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-white/5 hover:-translate-y-0.5 border border-zinc-200 dark:border-white/10 shadow-sm transition cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-amber-500" />
            <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
          </button>

          <button
            type="button"
            data-testid="toggle-theme"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:-translate-y-0.5 border border-zinc-200 dark:border-white/10 shadow-sm transition cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
          </button>

          <button
            type="button"
            data-testid="open-search"
            onClick={onOpenSearch}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-white/5 hover:-translate-y-0.5 border border-zinc-200 dark:border-white/10 shadow-sm transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{t.searchPlaceholder}</span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-black/40 border border-zinc-200 dark:border-white/10">
              {t.searchShortcut}
            </kbd>
          </button>

          <button
            type="button"
            data-testid="open-profile"
            onClick={onOpenProfile}
            aria-label={t.profileTitle}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:-translate-y-0.5 border border-zinc-200 dark:border-white/10 shadow-sm transition cursor-pointer"
          >
            <User className="w-4 h-4" />
          </button>

          <button
            type="button"
            data-testid="open-cart"
            onClick={onOpenCart}
            aria-label={t.cartTitle}
            className="relative p-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:-translate-y-0.5 border border-zinc-200 dark:border-white/10 shadow-sm transition cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span
                data-testid="cart-badge"
                className="absolute -top-1.5 -end-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center shadow"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
