// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file App.tsx
 * @description Owner and Staff Dashboard with borderless sidebar, RBAC role preview, order approval, and inventory.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useEffect, useState } from 'react';
import { Globe, LayoutDashboard, Moon, Package, ShoppingBag, Sun, Users } from 'lucide-react';
import { OrdersPanel } from './components/OrdersPanel';
import { ProductsPanel } from './components/ProductsPanel';
import { StaffPanel } from './components/StaffPanel';
import { INITIAL_INVENTORY, INITIAL_ORDERS, INITIAL_STAFF } from './data/mockDashboard';
import { translations } from './i18n/translations';
import type { DashboardTab, Language, PermissionKey, ThemeMode } from './types/dashboard';

export function App() {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('dash_lang') as Language) || 'ar');
  const [theme, setTheme] = useState<ThemeMode>(() => (localStorage.getItem('dash_theme') as ThemeMode) || 'dark');
  const [tab, setTab] = useState<DashboardTab>(() => (localStorage.getItem('dash_tab') as DashboardTab) || 'orders');
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [activeStaffId, setActiveStaffId] = useState(INITIAL_STAFF[0].id);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [products, setProducts] = useState(INITIAL_INVENTORY);

  const t = translations[lang];
  const currentStaff = staff.find((s) => s.id === activeStaffId) ?? staff[0];
  const hasPerm = (perm: PermissionKey) => currentStaff.isActive && currentStaff.permissions.includes(perm);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('dash_lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('dash_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('dash_tab', tab);
  }, [tab]);

  const approvedRevenue = orders
    .filter((o) => o.status !== 'pending' && o.status !== 'rejected')
    .reduce((sum, o) => sum + o.totalIqd, 0);
  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const activeStaffCount = staff.filter((s) => s.isActive).length;
  const lowStockCount = products.filter((p) => p.stock <= 6).length;

  const navItems: { id: DashboardTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: t.tabOverview, icon: LayoutDashboard },
    { id: 'orders', label: t.tabOrders, icon: ShoppingBag },
    { id: 'products', label: t.tabProducts, icon: Package },
    { id: 'staff', label: t.tabStaff, icon: Users },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Borderless sidebar per project-profile.yaml */}
      <aside className="w-full lg:w-64 shrink-0 bg-zinc-100/70 dark:bg-[#141417] p-5 flex flex-col justify-between gap-6">
        <div>
          <div className="mb-6">
            <p className="text-lg font-extrabold tracking-widest text-amber-500">{t.brand}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.subtitle}</p>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    tab === item.id
                      ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-[11px] text-zinc-500 dark:text-zinc-400 mb-1">
              {t.activeSession}
            </label>
            <select
              value={activeStaffId}
              onChange={(e) => setActiveStaffId(e.target.value)}
              className="w-full rounded-xl bg-white dark:bg-[#1e1e22] border border-zinc-200 dark:border-white/10 px-2.5 py-2 text-xs font-semibold"
            >
              {staff.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.fullName} — {lang === 'ar' ? s.jobTitleAr : s.jobTitleEn}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-semibold cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-amber-500" />
              <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme((th) => (th === 'dark' ? 'light' : 'dark'))}
              className="p-2 rounded-xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-5 sm:p-7 space-y-6 max-w-6xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: t.kpiRevenue, value: `${new Intl.NumberFormat('en-US').format(approvedRevenue)} ${t.iqd}`, delta: '+18.4%' },
            { label: t.kpiPendingOrders, value: String(pendingCount), delta: 'Live' },
            { label: t.kpiActiveStaff, value: String(activeStaffCount), delta: 'RBAC' },
            { label: t.kpiLowStock, value: String(lowStockCount), delta: lowStockCount > 0 ? 'Alert' : 'OK' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-4 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{kpi.label}</p>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-500">
                  {kpi.delta}
                </span>
              </div>
              <p className="mt-2 text-lg font-extrabold text-amber-500">{kpi.value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-bold">{lang === 'ar' ? 'توزيع مراحل الطلبات' : 'Order Fulfillment Pipeline'}</span>
            <span className="text-zinc-500 dark:text-zinc-400">{orders.length}</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-white/5 overflow-hidden flex">
            <div
              className="bg-amber-500 transition-all duration-500"
              style={{ width: `${(pendingCount / Math.max(orders.length, 1)) * 100}%` }}
            />
            <div
              className="bg-emerald-500 transition-all duration-500"
              style={{ width: `${((orders.length - pendingCount) / Math.max(orders.length, 1)) * 100}%` }}
            />
          </div>
        </div>

        {(tab === 'overview' || tab === 'orders') && (
          <OrdersPanel
            orders={orders}
            canApprove={hasPerm('approve_orders')}
            lang={lang}
            t={t}
            onUpdateStatus={(orderId, status) =>
              setOrders((prev) =>
                prev.map((o) => (o.id === orderId ? { ...o, status, handledBy: currentStaff.fullName } : o))
              )
            }
          />
        )}

        {(tab === 'overview' || tab === 'products') && (
          <ProductsPanel
            products={products}
            canManageProducts={hasPerm('manage_products')}
            canManageInventory={hasPerm('manage_inventory')}
            lang={lang}
            t={t}
            onAdjustStock={(id, delta) =>
              setProducts((prev) =>
                prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p))
              )
            }
            onAddProduct={(prod) => setProducts((prev) => [prod, ...prev])}
          />
        )}

        {(tab === 'overview' || tab === 'staff') && (
          <StaffPanel
            staff={staff}
            canManageStaff={hasPerm('manage_staff')}
            lang={lang}
            t={t}
            onAddStaff={(member) => setStaff((prev) => [...prev, member])}
            onToggleActive={(id) =>
              setStaff((prev) => prev.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s)))
            }
            onTogglePermission={(id, perm) =>
              setStaff((prev) =>
                prev.map((s) => {
                  if (s.id !== id) return s;
                  const exists = s.permissions.includes(perm);
                  return {
                    ...s,
                    permissions: exists
                      ? s.permissions.filter((p) => p !== perm)
                      : [...s.permissions, perm],
                  };
                })
              )
            }
          />
        )}
      </main>
    </div>
  );
}
export default App;
