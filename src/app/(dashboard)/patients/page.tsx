"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { patients, statusColors } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

export default function PatientsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "pending" | "inactive">("all");

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || p.conditions.some(c => c.toLowerCase().includes(q));
      }
      return true;
    });
  }, [search, statusFilter]);

  return (
    <>
      <Header title="Patients" />
      <div className="p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <input type="search" placeholder="Search name, email, condition..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)}
            className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-white">
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="inactive">Inactive</option>
          </select>
          <span className="text-sm text-zinc-500">{filtered.length} patients</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold text-white" style={{ backgroundColor: p.avatarColor }}>
                    {p.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900 dark:text-white">{p.name}</h3>
                    <p className="text-xs text-zinc-500">{p.email}</p>
                  </div>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusColors[p.status]}`}>{p.status}</span>
              </div>
              <div className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                <p>DOB: {formatDate(p.dateOfBirth)} • {p.gender} • {p.bloodType || "—"}</p>
                <p>Phone: {p.phone}</p>
                {p.lastVisit && <p>Last visit: {formatDate(p.lastVisit)}</p>}
                {p.conditions.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {p.conditions.map((c) => (
                      <span key={c} className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800">{c}</span>
                    ))}
                  </div>
                )}
                {p.allergies.length > 0 && (
                  <p className="text-xs text-red-600 dark:text-red-400">Allergies: {p.allergies.join(", ")}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
