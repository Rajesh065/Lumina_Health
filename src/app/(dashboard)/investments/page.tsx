"use client";

import { Header } from "@/components/layout/Header";
import { investments } from "@/lib/data/mock";
import { formatCurrency, formatPercentage } from "@/lib/utils";

export default function InvestmentsPage() {
  const totalValue = investments.reduce((s, i) => s + i.quantity * i.currentPrice, 0);
  const totalCost = investments.reduce((s, i) => s + i.quantity * i.purchasePrice, 0);
  const totalGain = totalValue - totalCost;
  const totalGainPct = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;

  return (
    <>
      <Header title="Investments" />
      <div className="p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Portfolio Value</p>
            <p className="mt-1 text-2xl font-bold">{formatCurrency(totalValue)}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Total Cost Basis</p>
            <p className="mt-1 text-2xl font-bold">{formatCurrency(totalCost)}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Total Gain / Loss</p>
            <p className={`mt-1 text-2xl font-bold ${totalGain >= 0 ? "text-emerald-600" : "text-red-500"}`}>
              {totalGain >= 0 ? "+" : ""}
              {formatCurrency(totalGain)} ({formatPercentage(totalGainPct)})
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50">
              <tr>
                <th className="px-4 py-3 font-medium text-zinc-500">Asset</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Type</th>
                <th className="px-4 py-3 font-medium text-zinc-500 text-right">Qty</th>
                <th className="px-4 py-3 font-medium text-zinc-500 text-right">Avg Cost</th>
                <th className="px-4 py-3 font-medium text-zinc-500 text-right">Price</th>
                <th className="px-4 py-3 font-medium text-zinc-500 text-right">Value</th>
                <th className="px-4 py-3 font-medium text-zinc-500 text-right">Gain/Loss</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {investments.map((inv) => {
                const value = inv.quantity * inv.currentPrice;
                const cost = inv.quantity * inv.purchasePrice;
                const gain = value - cost;
                const gainPct = cost > 0 ? (gain / cost) * 100 : 0;
                return (
                  <tr key={inv.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-zinc-900 dark:text-white">{inv.name}</p>
                      {inv.symbol && <p className="text-xs text-zinc-500">{inv.symbol}</p>}
                    </td>
                    <td className="px-4 py-3 capitalize text-zinc-500">{inv.type.replace("_", " ")}</td>
                    <td className="px-4 py-3 text-right">{inv.quantity}</td>
                    <td className="px-4 py-3 text-right">{formatCurrency(inv.purchasePrice)}</td>
                    <td className="px-4 py-3 text-right font-medium">{formatCurrency(inv.currentPrice)}</td>
                    <td className="px-4 py-3 text-right font-semibold">{formatCurrency(value)}</td>
                    <td className={`px-4 py-3 text-right font-semibold ${gain >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                      {gain >= 0 ? "+" : ""}
                      {formatCurrency(gain)}
                      <span className="block text-xs font-normal">{formatPercentage(gainPct)}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
