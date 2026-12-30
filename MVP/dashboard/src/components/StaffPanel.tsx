// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file StaffPanel.tsx
 * @description Owner RBAC panel to create staff accounts with custom job titles and granular permissions.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useState } from 'react';
import { Lock, ShieldCheck, UserPlus, X } from 'lucide-react';
import type { Language, PermissionKey, StaffAccount } from '../types/dashboard';

interface StaffPanelProps {
  staff: StaffAccount[];
  canManageStaff: boolean;
  lang: Language;
  t: Record<string, string>;
  onAddStaff: (member: StaffAccount) => void;
  onToggleActive: (id: string) => void;
  onTogglePermission: (id: string, perm: PermissionKey) => void;
}

const ALL_PERMISSIONS: PermissionKey[] = [
  'view_orders',
  'approve_orders',
  'manage_products',
  'manage_inventory',
  'manage_staff',
  'view_analytics',
];

function isIraqiPhoneValid(raw: string): boolean {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.startsWith('964')) {
    const local = digits.slice(3);
    return local.length === 10 || (local.startsWith('0') && local.length === 11);
  }
  return (digits.startsWith('07') && digits.length === 11) || (digits.startsWith('7') && digits.length === 10);
}

export function StaffPanel({
  staff,
  canManageStaff,
  lang,
  t,
  onAddStaff,
  onToggleActive,
  onTogglePermission,
}: StaffPanelProps) {
  const [openAdd, setOpenAdd] = useState(false);
  const [fullName, setFullName] = useState('');
  const [jobTitleAr, setJobTitleAr] = useState('');
  const [jobTitleEn, setJobTitleEn] = useState('');
  const [phone, setPhone] = useState('');
  const [perms, setPerms] = useState<PermissionKey[]>(['view_orders']);
  const [error, setError] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isIraqiPhoneValid(phone)) {
      setError(t.phoneError);
      return;
    }
    onAddStaff({
      id: `staff-${Date.now()}`,
      fullName: fullName.trim(),
      jobTitleAr: jobTitleAr.trim(),
      jobTitleEn: jobTitleEn.trim() || jobTitleAr.trim(),
      phone: phone.replace(/[^\d]/g, ''),
      isOwner: false,
      isActive: true,
      permissions: perms,
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setFullName('');
    setJobTitleAr('');
    setJobTitleEn('');
    setPhone('');
    setPerms(['view_orders']);
    setError('');
    setOpenAdd(false);
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-500" />
          <h2 className="text-base font-bold">{t.staffTitle}</h2>
        </div>

        {canManageStaff ? (
          <button
            type="button"
            onClick={() => setOpenAdd(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>{t.addStaff}</span>
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
            <Lock className="w-3.5 h-3.5" />
            <span>{t.noPermission}</span>
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {staff.map((member) => (
          <div
            key={member.id}
            className="rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold">{member.fullName}</h3>
                  {member.isOwner && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500 font-bold">
                      {t.ownerBadge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {lang === 'ar' ? member.jobTitleAr : member.jobTitleEn}
                </p>
                <p className="text-[11px] text-zinc-400 mt-0.5" dir="ltr">
                  {member.phone}
                </p>
              </div>

              {!member.isOwner && canManageStaff && (
                <button
                  type="button"
                  onClick={() => onToggleActive(member.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    member.isActive
                      ? 'bg-emerald-500/15 text-emerald-500'
                      : 'bg-red-500/15 text-red-500'
                  }`}
                >
                  {member.isActive ? t.active : t.suspended}
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {ALL_PERMISSIONS.map((perm) => {
                const enabled = member.permissions.includes(perm);
                return (
                  <button
                    key={perm}
                    type="button"
                    disabled={!canManageStaff || member.isOwner}
                    onClick={() => onTogglePermission(member.id, perm)}
                    className={`px-2 py-1 rounded-md text-[11px] font-medium border transition ${
                      enabled
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400'
                        : 'bg-transparent border-zinc-200 dark:border-white/10 text-zinc-400'
                    } ${canManageStaff && !member.isOwner ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    {t[`perm_${perm}`]}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {openAdd && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreate}
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg rounded-[10px] bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-5 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 pb-2">
              <h3 className="text-sm font-bold">{t.addStaff}</h3>
              <button type="button" onClick={() => setOpenAdd(false)} className="p-1 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs mb-1">{t.fullName}</label>
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 border-s-4 border-s-amber-500 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">{t.phone}</label>
                <input
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
                  placeholder="07701234567"
                  className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 border-s-4 border-s-amber-500 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">{t.jobTitleAr}</label>
                <input
                  required
                  value={jobTitleAr}
                  onChange={(e) => setJobTitleAr(e.target.value)}
                  placeholder="مشرف مبيعات"
                  className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 border-s-4 border-s-amber-500 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">{t.jobTitleEn}</label>
                <input
                  value={jobTitleEn}
                  onChange={(e) => setJobTitleEn(e.target.value)}
                  placeholder="Sales Supervisor"
                  className="w-full rounded-[7px] border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/30 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold mb-2">{t.permissionsLabel}</p>
              <div className="grid grid-cols-2 gap-2">
                {ALL_PERMISSIONS.map((perm) => (
                  <label key={perm} className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={perms.includes(perm)}
                      onChange={() =>
                        setPerms((prev) =>
                          prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
                        )
                      }
                      className="accent-amber-500"
                    />
                    <span>{t[`perm_${perm}`]}</span>
                  </label>
                ))}
              </div>
            </div>

            {error && <p className="text-xs text-red-500">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold py-2.5 text-xs cursor-pointer"
            >
              {t.saveStaff}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
