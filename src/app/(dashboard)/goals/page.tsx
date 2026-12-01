"use client";

import { Header } from "@/components/layout/Header";
import { goals } from "@/lib/data/mock";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function GoalsPage() {
  return (
    <>
      <Header title="Goals" />
      <div className="p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {goals.map((g) => {
            const pct = Math.min((g.currentAmount / g.targetAmount) * 100, 100);
            const remaining = g.targetAmount - g.currentAmount;
            return (
              <div
                key={g.id}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-zinc-900 dark:text-white">{g.name}</h3>
                    {g.description && (
                      <p className="mt-0.5 text-xs text-zinc-500">{g.description}</p>
                    )}
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                      g.status === "completed"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                        : g.status === "active"
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                        : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {g.status}
                  </span>
                </div>
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {formatCurrency(g.currentAmount)}
                </p>
                <p className="text-sm text-zinc-500">of {formatCurrency(g.targetAmount)}</p>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs text-zinc-500">
                  <span>{pct.toFixed(1)}% complete</span>
                  {g.status !== "completed" && <span>{formatCurrency(remaining)} left</span>}
                </div>
                {g.deadline && (
                  <p className="mt-2 text-xs text-zinc-400">Deadline: {formatDate(g.deadline)}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
