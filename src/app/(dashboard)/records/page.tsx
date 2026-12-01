import { Header } from "@/components/layout/Header";
import { healthRecords } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

const typeIcons: Record<string, string> = {
  lab: "🧪", imaging: "📷", note: "📝", prescription: "💊", vital: "❤️", allergy: "⚠️", condition: "🩺",
};

export default function RecordsPage() {
  return (
    <>
      <Header title="Health Records" />
      <div className="p-6">
        <div className="space-y-3">
          {healthRecords.map((r) => (
            <div key={r.id} className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-start gap-4">
                <div className="text-2xl">{typeIcons[r.type] || "📄"}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-zinc-900 dark:text-white">{r.title}</h3>
                    <span className="text-xs text-zinc-500">{formatDate(r.date)}</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{r.summary}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-zinc-500">
                    <span className="capitalize">{r.type}</span>
                    <span>• {r.provider}</span>
                    {r.severity && (
                      <span className={`rounded-full px-2 py-0.5 font-medium ${
                        r.severity === "high" || r.severity === "critical" ? "bg-red-100 text-red-700" :
                        r.severity === "moderate" ? "bg-amber-100 text-amber-700" : "bg-zinc-100 text-zinc-600"
                      }`}>{r.severity}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
