// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file ProfileOrdersModal.tsx
 * @description Custom accessible dialog for customer body measurements (+964 phone) and order tracking.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useState } from 'react';
import { CheckCircle2, Ruler, X } from 'lucide-react';
import type { CustomerProfile, FitPreference, Language, StoreOrder } from '../types/store';
import { formatIQD, normalizeIraqiPhoneDigits, validateIraqiPhone } from '../utils/formatters';

interface ProfileOrdersModalProps {
  profile: CustomerProfile;
  orders: StoreOrder[];
  lang: Language;
  t: Record<string, string>;
  onSaveProfile: (next: CustomerProfile) => void;
  onClose: () => void;
}

export function ProfileOrdersModal({
  profile,
  orders,
  lang,
  t,
  onSaveProfile,
  onClose,
}: ProfileOrdersModalProps) {
  const [form, setForm] = useState<CustomerProfile>(profile);
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.city.trim()) return;
    if (!validateIraqiPhone(form.phone)) {
      setError(t.phoneError);
      return;
    }
    setError('');
    onSaveProfile(form);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="animate-modal-3d w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[10px] bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-5 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold">{t.profileTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">{t.fullName}</label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 border-s-4 border-s-amber-500 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">{t.phoneLabel}</label>
              <input
                type="tel"
                dir="ltr"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: normalizeIraqiPhoneDigits(e.target.value) })}
                placeholder="07701234567"
                className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 border-s-4 border-s-amber-500 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">{t.cityLabel}</label>
            <input
              type="text"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 border-s-4 border-s-amber-500 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">{t.heightLabel}</label>
              <input
                type="number"
                min={130}
                max={220}
                value={form.heightCm}
                onChange={(e) => setForm({ ...form, heightCm: Number(e.target.value) })}
                className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">{t.weightLabel}</label>
              <input
                type="number"
                min={35}
                max={180}
                value={form.weightKg}
                onChange={(e) => setForm({ ...form, weightKg: Number(e.target.value) })}
                className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">{t.fitPrefLabel}</label>
              <select
                value={form.fitPreference}
                onChange={(e) => setForm({ ...form, fitPreference: e.target.value as FitPreference })}
                className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#1e1e22] px-2 py-2 text-sm"
              >
                <option value="slim">{t.fitSlim}</option>
                <option value="regular">{t.fitRegular}</option>
                <option value="oversized">{t.fitOversized}</option>
              </select>
            </div>
          </div>

          {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
          {savedMsg && (
            <p className="text-xs text-emerald-500 font-medium flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.profileSaved}</span>
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2.5 text-sm transition cursor-pointer"
          >
            {t.saveProfile}
          </button>
        </form>

        <div className="border-t border-zinc-200 dark:border-white/10 pt-4">
          <h3 className="text-sm font-bold mb-2">{t.ordersTitle}</h3>
          {orders.length === 0 ? (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.noOrders}</p>
          ) : (
            <div className="space-y-2">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl bg-zinc-100 dark:bg-white/5 p-3 flex items-center justify-between text-xs"
                >
                  <div>
                    <p className="font-bold">{order.id}</p>
                    <p className="text-zinc-500 dark:text-zinc-400">{order.createdAt}</p>
                  </div>
                  <div className="text-end">
                    <p className="font-bold text-amber-500">{formatIQD(order.totalIqd, lang)}</p>
                    <span className="inline-block mt-0.5 px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 font-medium">
                      {t[`status${order.status[0].toUpperCase()}${order.status.slice(1)}`] ?? order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
