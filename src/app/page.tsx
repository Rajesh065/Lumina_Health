import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-teal-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-teal-950">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-sm font-bold text-white shadow-lg shadow-teal-500/30">
            L
          </div>
          <span className="text-xl font-bold tracking-tight">Lumina Health</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
            Sign in
          </Link>
          <Link href="/dashboard" className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:bg-teal-700">
            Open Dashboard
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-4xl px-6 pb-20 pt-16 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-700 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300">
          <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
          AI-Powered Digital Health Platform
        </div>
        <h1 className="mb-6 text-5xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
          Care that is{" "}
          <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
            intelligent & connected
          </span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          Lumina Health helps clinicians manage patients, appointments, records, and medications with
          AI-assisted insights — built for real-world telemedicine and primary care workflows.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/dashboard" className="rounded-full bg-zinc-900 px-8 py-3.5 text-base font-semibold text-white shadow-xl transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100">
            Explore Demo Dashboard
          </Link>
          <Link href="/ai-advisor" className="rounded-full border border-zinc-300 bg-white px-8 py-3.5 text-base font-semibold text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
            Try AI Clinical Advisor
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: "🏥", title: "Clinical Dashboard", desc: "Today’s appointments, key vitals, risk alerts and patient load in one clear view." },
            { icon: "👥", title: "Patient Management", desc: "Searchable patient list with conditions, allergies, last visit and status." },
            { icon: "📅", title: "Appointments", desc: "Video, in-person and phone visits with status tracking and quick actions." },
            { icon: "📋", title: "Health Records", desc: "Labs, imaging, notes and prescriptions with severity indicators." },
            { icon: "💊", title: "Medications", desc: "Active medication lists, dosages, and prescribing physician context." },
            { icon: "🤖", title: "AI Clinical Advisor", desc: "Chat-based assistant for patient summaries, risk flags and clinical questions." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-4 text-3xl">{f.icon}</div>
              <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">{f.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
        <p>Lumina Health • Built with Next.js 16, React 19, TypeScript & Tailwind CSS 4</p>
        <p className="mt-1">Demo platform for digital health & telemedicine workflows</p>
      </footer>
    </div>
  );
}
