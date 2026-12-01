"use client";

import { Header } from "@/components/layout/Header";
import { budgets } from "@/lib/data/mock";
import { formatCurrency } from "@/lib/utils";

export default function BudgetsPage() {
  const totalBudgeted = budgets.reduce((s, b) => s + b.amount, 0);
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);

  return (
    <>
      <Header title="Budgets" />
      <div className="p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Total Budgeted</p>
            <p className="mt-1 text-2xl font-bold">{formatCurrency(totalBudgeted)}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Total Spent</p>
            <p className="mt-1 text-2xl font-bold">{formatCurrency(totalSpent)}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Remaining</p>
            <p className={`mt-1 text-2xl font-bold ${totalBudgeted - totalSpent >= 0 ? "text-emerald-600" : "text-red-500"}`}>
              {formatCurrency(totalBudgeted - totalSpent)}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {budgets.map((b) => {
            const pct = Math.min((b.spent / b.amount) * 100, 100);
            const over = b.spent > b.amount;
            return (
              <div
                key={b.id}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: b.color }} />
                    <h3 className="font-semibold text-zinc-900 dark:text-white">{b.name}</h3>
                  </div>
                  <span className="text-xs capitalize text-zinc-500">{b.period}</span>
                </div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-zinc-500">Spent</span>
                  <span className={over ? "font-semibold text-red-500" : "font-semibold"}>
                    {formatCurrency(b.spent)} / {formatCurrency(b.amount)}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className={`h-full rounded-full ${over ? "bg-red-500" : "bg-blue-600"}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-zinc-500">
                  {over
                    ? `Over by ${formatCurrency(b.spent - b.amount)}`
                    : `${formatCurrency(b.amount - b.spent)} remaining`}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
