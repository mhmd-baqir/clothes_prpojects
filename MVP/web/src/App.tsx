// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file App.tsx
 * @description Main storefront application coordinating navigation, filters, AI Fitting Room, cart, and profile state.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useEffect, useState } from 'react';
import { Shirt, SlidersHorizontal } from 'lucide-react';
import { CartDrawerModal } from './components/CartDrawerModal';
import { EditorialHero } from './components/EditorialHero';
import { FiltersSidebar } from './components/FiltersSidebar';
import { FittingRoomPanel } from './components/FittingRoomPanel';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductSkeletonGrid } from './components/ProductSkeletonGrid';
import { ProfileOrdersModal } from './components/ProfileOrdersModal';
import { PromoTicker } from './components/PromoTicker';
import { ApiKeyModal, SearchModal, ZoomPreviewModal } from './components/QuickModals';
import { Scene3DBackground } from './components/Scene3DBackground';
import { STORE_PRODUCTS } from './data/products';
import { DEFAULT_FILTERS, useStoreState } from './hooks/useStoreState';
import { translations } from './i18n/translations';
import type { Product, SortOption } from './types/store';
import { analyzeBodySilhouette, isProductRecommendedForBody } from './utils/formatters';

export function App() {
  const [modal, setModal] = useState<'none' | 'search' | 'profile' | 'cart' | 'apikey' | 'zoom'>('none');
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [mobileFittingOpen, setMobileFittingOpen] = useState(false);
  const [inspectProduct, setInspectProduct] = useState<Product | null>(null);

  const initialLang = (localStorage.getItem('store_lang') as 'ar' | 'en') || 'ar';
  const state = useStoreState(translations[initialLang].orderPlaced);
  const t = translations[state.lang];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setModal((prev) => (prev === 'search' ? 'none' : 'search'));
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const cartCount = state.cart.reduce((s, i) => s + i.quantity, 0);
  const bodyAnalysis = analyzeBodySilhouette(
    state.profile.heightCm,
    state.profile.weightKg,
    state.profile.fitPreference,
    state.lang
  );

  return (
    <div className="min-h-screen flex flex-col relative">
      <Scene3DBackground />
      <PromoTicker lang={state.lang} />
      <Navbar
        activeTab={state.activeTab}
        onSelectTab={state.setActiveTab}
        lang={state.lang}
        onToggleLang={() => state.setLang((l) => (l === 'ar' ? 'en' : 'ar'))}
        theme={state.theme}
        onToggleTheme={() => state.setTheme((th) => (th === 'dark' ? 'light' : 'dark'))}
        cartCount={cartCount}
        onOpenSearch={() => setModal('search')}
        onOpenProfile={() => setModal('profile')}
        onOpenCart={() => setModal('cart')}
        t={t}
      />

      {state.toast && (
        <div className="fixed bottom-5 end-5 z-50 rounded-xl bg-emerald-600 text-white px-4 py-2.5 text-xs font-bold shadow-xl">
          {state.toast}
        </div>
      )}

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1">
        <EditorialHero
          profile={state.profile}
          lang={state.lang}
          onEditProfile={() => setModal('profile')}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-baseline gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight">
              {state.activeTab === 'new-arrivals' ? t.navNewArrivals : state.activeTab === 'sale' ? t.navSale : t.navShop}
            </h1>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {state.visibleProducts.length} {t.productsCount}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowSkeleton(true);
                setTimeout(() => setShowSkeleton(false), 600);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{t.simulateLoading}</span>
            </button>

            <select
              value={state.sortBy}
              onChange={(e) => state.setSortBy(e.target.value as SortOption)}
              className="rounded-lg bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium"
            >
              <option value="newest">{t.sortNewest}</option>
              <option value="price-asc">{t.sortPriceAsc}</option>
              <option value="price-desc">{t.sortPriceDesc}</option>
              <option value="rating">{t.sortRating}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 xl:col-span-3 space-y-4 lg:sticky lg:top-20">
            <FittingRoomPanel
              equipped={state.equipped}
              isScanning={state.isScanning}
              profile={state.profile}
              lang={state.lang}
              t={t}
              onUpdateBody={(heightCm, weightKg) => state.setProfile((p) => ({ ...p, heightCm, weightKg }))}
              onTryOn={state.tryOnProduct}
              onRemoveSlot={(slot) => state.setEquipped((prev) => { const n = { ...prev }; delete n[slot]; return n; })}
              onStartOver={() => state.setEquipped({})}
              onOpenApiKey={() => setModal('apikey')}
              onZoom={() => setModal('zoom')}
              onAddFullLook={(items, size) => {
                items.forEach((item) => state.addToBag(item, item.sizes.includes(size) ? size : item.sizes[0]));
                setModal('cart');
              }}
            />
            <FiltersSidebar
              filters={state.filters}
              onChange={state.setFilters}
              onReset={() => state.setFilters(DEFAULT_FILTERS)}
              lang={state.lang}
              t={t}
            />
          </div>

          <section className="lg:col-span-8 xl:col-span-9">
            {showSkeleton ? (
              <ProductSkeletonGrid />
            ) : state.visibleProducts.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-10 text-center">
                <p className="text-sm font-bold">{t.emptyProducts}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{t.emptyProductsSub}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {state.visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    lang={state.lang}
                    t={t}
                    isWishlisted={state.wishlist.includes(product.id)}
                    isEquipped={state.equipped[product.slot]?.id === product.id}
                    isBodyMatch={isProductRecommendedForBody(product, bodyAnalysis.buildKey)}
                    onToggleWishlist={(id) =>
                      state.setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))
                    }
                    onTryOn={state.tryOnProduct}
                    onQuickAdd={(p) => state.addToBag(p)}
                    onInspect={setInspectProduct}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <button
        type="button"
        onClick={() => setMobileFittingOpen(true)}
        className="lg:hidden fixed bottom-4 start-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#d97736] text-white px-4 py-2.5 text-xs font-bold shadow-xl"
      >
        <Shirt className="w-4 h-4" />
        <span>{t.fittingRoom}</span>
      </button>

      {mobileFittingOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/70 p-4 flex items-center justify-center">
          <div className="w-full max-w-sm">
            <FittingRoomPanel
              equipped={state.equipped}
              isScanning={state.isScanning}
              profile={state.profile}
              lang={state.lang}
              t={t}
              onUpdateBody={(heightCm, weightKg) => state.setProfile((p) => ({ ...p, heightCm, weightKg }))}
              onTryOn={state.tryOnProduct}
              onRemoveSlot={(slot) => state.setEquipped((prev) => { const n = { ...prev }; delete n[slot]; return n; })}
              onStartOver={() => state.setEquipped({})}
              onOpenApiKey={() => setModal('apikey')}
              onZoom={() => setModal('zoom')}
              onCloseMobile={() => setMobileFittingOpen(false)}
            />
          </div>
        </div>
      )}

      {inspectProduct && (
        <ProductDetailModal
          product={inspectProduct}
          profile={state.profile}
          lang={state.lang}
          t={t}
          onAddToBag={state.addToBag}
          onTryOn={state.tryOnProduct}
          onClose={() => setInspectProduct(null)}
        />
      )}

      {modal === 'profile' && (
        <ProfileOrdersModal
          profile={state.profile}
          orders={state.orders}
          lang={state.lang}
          t={t}
          onSaveProfile={state.setProfile}
          onClose={() => setModal('none')}
        />
      )}

      {modal === 'cart' && (
        <CartDrawerModal
          items={state.cart}
          products={STORE_PRODUCTS}
          lang={state.lang}
          t={t}
          onUpdateQty={(pid, size, d) =>
            state.setCart((c) =>
              c.map((i) => (i.productId === pid && i.size === size ? { ...i, quantity: i.quantity + d } : i))
                .filter((i) => i.quantity > 0)
            )
          }
          onRemove={(pid, size) => state.setCart((c) => c.filter((i) => !(i.productId === pid && i.size === size)))}
          onCheckout={() => {
            state.placeOrder();
            setModal('profile');
          }}
          onClose={() => setModal('none')}
        />
      )}

      {modal === 'search' && (
        <SearchModal products={STORE_PRODUCTS} lang={state.lang} t={t} onSelectProduct={setInspectProduct} onClose={() => setModal('none')} />
      )}
      {modal === 'apikey' && (
        <ApiKeyModal currentKey={state.profile.aiApiKey ?? ''} t={t} onSave={(aiApiKey) => state.setProfile((p) => ({ ...p, aiApiKey }))} onClose={() => setModal('none')} />
      )}
      {modal === 'zoom' && (
        <ZoomPreviewModal equipped={state.equipped} profile={state.profile} t={t} onClose={() => setModal('none')} />
      )}
    </div>
  );
}
export default App;
