"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { appointments, statusColors, typeLabels } from "@/lib/data/mock";

export default function AppointmentsPage() {
  const [statusFilter, setStatusFilter] = useState<"all" | string>("all");
  const [typeFilter, setTypeFilter] = useState<"all" | string>("all");

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      if (typeFilter !== "all" && a.type !== typeFilter) return false;
      return true;
    });
  }, [statusFilter, typeFilter]);

  return (
    <>
      <Header title="Appointments" />
      <div className="p-6 space-y-4">
        <div className="flex flex-wrap gap-3">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-white">
            <option value="all">All statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-white">
            <option value="all">All types</option>
            <option value="video">Video</option>
            <option value="in_person">In-Person</option>
            <option value="phone">Phone</option>
            <option value="follow_up">Follow-up</option>
          </select>
          <span className="text-sm text-zinc-500 self-center">{filtered.length} appointments</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50">
              <tr>
                <th className="px-4 py-3 font-medium text-zinc-500">Patient</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Type</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Date & Time</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Reason</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {filtered.map((a) => (
                <tr key={a.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-4 py-3 font-medium text-zinc-900 dark:text-white">{a.patientName}</td>
                  <td className="px-4 py-3 text-zinc-500">{typeLabels[a.type]}</td>
                  <td className="px-4 py-3 text-zinc-500">{a.date} at {a.time}</td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{a.reason}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusColors[a.status]}`}>
                      {a.status.replace("_", " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
