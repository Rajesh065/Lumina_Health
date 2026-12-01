import { Header } from "@/components/layout/Header";
import { medications, patients } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

const patientMap = Object.fromEntries(patients.map(p => [p.id, p.name]));

export default function MedicationsPage() {
  const active = medications.filter(m => m.status === "active");

  return (
    <>
      <Header title="Medications" />
      <div className="p-6">
        <div className="mb-4 text-sm text-zinc-500">{active.length} active medications across patients</div>
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50">
              <tr>
                <th className="px-4 py-3 font-medium text-zinc-500">Medication</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Patient</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Dosage</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Frequency</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Prescribed By</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Started</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {active.map((m) => (
                <tr key={m.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-zinc-900 dark:text-white">{m.name}</p>
                    {m.instructions && <p className="text-xs text-zinc-500">{m.instructions}</p>}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{patientMap[m.patientId]}</td>
                  <td className="px-4 py-3">{m.dosage}</td>
                  <td className="px-4 py-3 text-zinc-500">{m.frequency}</td>
                  <td className="px-4 py-3 text-zinc-500">{m.prescribedBy}</td>
                  <td className="px-4 py-3 text-zinc-500">{formatDate(m.startDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
