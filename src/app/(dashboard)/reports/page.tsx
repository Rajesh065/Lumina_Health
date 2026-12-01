import { Header } from "@/components/layout/Header";
import { getDashboardStats, appointments, patients, medications, healthRecords } from "@/lib/data/mock";

export default function ReportsPage() {
  const stats = getDashboardStats();
  const completed = appointments.filter(a => a.status === "completed").length;
  const scheduled = appointments.filter(a => a.status === "scheduled").length;

  return (
    <>
      <Header title="Reports" />
      <div className="p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Active Patients</p>
            <p className="mt-1 text-2xl font-bold">{stats.activePatients}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Scheduled Visits</p>
            <p className="mt-1 text-2xl font-bold">{scheduled}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Completed Visits</p>
            <p className="mt-1 text-2xl font-bold">{completed}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">Active Meds</p>
            <p className="mt-1 text-2xl font-bold">{medications.filter(m => m.status === "active").length}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-3 font-semibold">Summary</h3>
          <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li>• {patients.length} total patients in panel ({stats.activePatients} active)</li>
            <li>• {appointments.length} appointments tracked ({scheduled} upcoming)</li>
            <li>• {healthRecords.length} health records with {stats.pendingRecords} needing attention</li>
            <li>• {medications.filter(m => m.status === "active").length} active medication orders</li>
          </ul>
        </div>
      </div>
    </>
  );
}
