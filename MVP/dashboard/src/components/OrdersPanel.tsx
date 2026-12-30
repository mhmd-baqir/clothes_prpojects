// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file OrdersPanel.tsx
 * @description Employee order approval & status progression panel with RBAC enforcement.
 * @created 2026-11-23
 * @modified 2026-11-23
 */
import { useState } from 'react';
import { Check, Lock, Truck, XCircle } from 'lucide-react';
import type { DashboardOrder, Language, OrderStatus } from '../types/dashboard';

interface OrdersPanelProps {
  orders: DashboardOrder[];
  canApprove: boolean;
  lang: Language;
  t: Record<string, string>;
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

const NEXT_STAGE: Partial<Record<OrderStatus, OrderStatus>> = {
  approved: 'preparing',
  preparing: 'shipped',
  shipped: 'delivered',
};

export function OrdersPanel({ orders, canApprove, lang, t, onUpdateStatus }: OrdersPanelProps) {
  const [filter, setFilter] = useState<'all' | OrderStatus>('all');
  const filtered = orders.filter((o) => (filter === 'all' ? true : o.status === filter));

  const formatIqd = (n: number) => `${new Intl.NumberFormat('en-US').format(n)} ${t.iqd}`;

  return (
    <section className="rounded-2xl bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold">{t.ordersTitle}</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as 'all' | OrderStatus)}
          className="rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 px-3 py-1.5 text-xs"
        >
          <option value="all">{t.allStatuses}</option>
          <option value="pending">{t.statusPending}</option>
          <option value="approved">{t.statusApproved}</option>
          <option value="preparing">{t.statusPreparing}</option>
          <option value="shipped">{t.statusShipped}</option>
          <option value="delivered">{t.statusDelivered}</option>
          <option value="rejected">{t.statusRejected}</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-start">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-400">
              <th className="py-2.5 pe-3 text-start">{t.orderId}</th>
              <th className="py-2.5 pe-3 text-start">{t.customer}</th>
              <th className="py-2.5 pe-3 text-start">{t.items}</th>
              <th className="py-2.5 pe-3 text-start">{t.total}</th>
              <th className="py-2.5 pe-3 text-start">{t.status}</th>
              <th className="py-2.5 text-start">{t.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
            {filtered.map((order) => {
              const nextStage = NEXT_STAGE[order.status];
              return (
                <tr key={order.id} className="hover:bg-zinc-50 dark:hover:bg-white/[0.02]">
                  <td className="py-3 pe-3 font-bold whitespace-nowrap">{order.id}</td>
                  <td className="py-3 pe-3">
                    <p className="font-semibold">{order.customerName}</p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400" dir="ltr">
                      {order.phone} · {order.city}
                    </p>
                    <p className="text-[11px] text-amber-500">{order.bodySummary}</p>
                  </td>
                  <td className="py-3 pe-3 max-w-xs">{order.itemsSummary}</td>
                  <td className="py-3 pe-3 font-bold whitespace-nowrap">{formatIqd(order.totalIqd)}</td>
                  <td className="py-3 pe-3 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded-md font-semibold ${
                        order.status === 'pending'
                          ? 'bg-amber-500/15 text-amber-500'
                          : order.status === 'rejected'
                            ? 'bg-red-500/15 text-red-500'
                            : 'bg-emerald-500/15 text-emerald-500'
                      }`}
                    >
                      {t[`status${order.status[0].toUpperCase()}${order.status.slice(1)}`] ?? order.status}
                    </span>
                    {order.handledBy && (
                      <p className="text-[10px] text-zinc-400 mt-1">
                        {lang === 'ar' ? `بواسطة: ${order.handledBy}` : `By: ${order.handledBy}`}
                      </p>
                    )}
                  </td>
                  <td className="py-3 whitespace-nowrap">
                    {!canApprove ? (
                      <span className="inline-flex items-center gap-1 text-zinc-400">
                        <Lock className="w-3.5 h-3.5" />
                        <span>{t.noPermission}</span>
                      </span>
                    ) : order.status === 'pending' ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(order.id, 'approved')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.approve}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(order.id, 'rejected')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>{t.reject}</span>
                        </button>
                      </div>
                    ) : nextStage ? (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(order.id, nextStage)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold cursor-pointer"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>{t.advance}</span>
                      </button>
                    ) : (
                      <span className="text-zinc-400">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
