import { Header } from "@/components/layout/Header";
import { getDashboardStats, patients, statusColors, typeLabels } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default function DashboardPage() {
  const stats = getDashboardStats();

  return (
    <>
      <Header title="Dashboard" />
      <div className="p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Today's Appointments" value={String(stats.todayAppointments)} sub="Scheduled for today" />
          <StatCard label="Upcoming" value={String(stats.upcomingAppointments)} sub="All scheduled visits" />
          <StatCard label="Active Patients" value={String(stats.activePatients)} sub="In your panel" />
          <StatCard label="Attention Items" value={String(stats.pendingRecords)} sub="Moderate+ severity records" />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
              <h2 className="font-semibold text-zinc-900 dark:text-white">Upcoming Appointments</h2>
              <Link href="/appointments" className="text-sm font-medium text-teal-600 hover:underline dark:text-teal-400">
                View all
              </Link>
            </div>
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {stats.recentAppointments.map((apt) => (
                <div key={apt.id} className="flex items-center justify-between px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-sm dark:bg-teal-950/40">
                      {apt.type === "video" ? "📹" : apt.type === "phone" ? "📞" : "🏥"}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-white">{apt.patientName}</p>
                      <p className="text-xs text-zinc-500">
                        {typeLabels[apt.type]} • {apt.date} at {apt.time} • {apt.reason}
                      </p>
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusColors[apt.status]}`}>
                    {apt.status.replace("_", " ")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <div className="border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
                <h2 className="font-semibold text-zinc-900 dark:text-white">Recent Patients</h2>
              </div>
              <div className="divide-y divide-zinc-100 p-2 dark:divide-zinc-800">
                {patients.slice(0, 5).map((p) => (
                  <Link key={p.id} href="/patients" className="flex items-center justify-between rounded-lg px-3 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white" style={{ backgroundColor: p.avatarColor }}>
                        {p.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-zinc-900 dark:text-white">{p.name}</p>
                        <p className="text-xs text-zinc-500">{p.conditions[0] || "No conditions"}</p>
                      </div>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${statusColors[p.status]}`}>
                      {p.status}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
            <h2 className="font-semibold text-zinc-900 dark:text-white">AI Clinical Insights</h2>
            <Link href="/ai-advisor" className="text-sm font-medium text-teal-600 hover:underline dark:text-teal-400">
              Open AI Advisor
            </Link>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-3">
            {stats.insights.map((ins) => (
              <div
                key={ins.id}
                className={`rounded-xl border p-4 ${
                  ins.severity === "warning"
                    ? "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30"
                    : ins.severity === "success"
                    ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"
                    : "border-teal-200 bg-teal-50 dark:border-teal-900 dark:bg-teal-950/30"
                }`}
              >
                <p className="mb-1 text-sm font-semibold text-zinc-900 dark:text-white">{ins.title}</p>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{ins.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-sm font-medium text-zinc-500">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">{value}</p>
      <p className="mt-1 text-xs text-zinc-500">{sub}</p>
    </div>
  );
}
