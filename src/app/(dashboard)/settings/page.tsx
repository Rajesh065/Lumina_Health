"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [prefs, setPrefs] = useState({
    emailAlerts: true, smsAlerts: false, aiInsights: true, appointmentReminders: true, labAlerts: true, theme: "system" as "light" | "dark" | "system",
  });

  return (
    <>
      <Header title="Settings" />
      <div className="p-6 max-w-2xl space-y-6">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 font-semibold">Notifications</h2>
          <div className="space-y-3">
            {(["emailAlerts", "smsAlerts", "aiInsights", "appointmentReminders", "labAlerts"] as const).map((key) => (
              <label key={key} className="flex items-center justify-between">
                <span className="text-sm capitalize text-zinc-700 dark:text-zinc-300">{key.replace(/([A-Z])/g, " $1").trim()}</span>
                <button onClick={() => { setPrefs(p => ({ ...p, [key]: !p[key] })); setSaved(false); }}
                  className={`relative h-6 w-11 rounded-full transition ${prefs[key] ? "bg-teal-600" : "bg-zinc-300 dark:bg-zinc-600"}`}>
                  <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition ${prefs[key] ? "translate-x-5" : ""}`} />
                </button>
              </label>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 font-semibold">Theme</h2>
          <div className="flex gap-3">
            {(["light", "dark", "system"] as const).map((t) => (
              <button key={t} onClick={() => { setPrefs(p => ({ ...p, theme: t })); setSaved(false); }}
                className={`rounded-lg border px-4 py-2 text-sm capitalize transition ${prefs.theme === t ? "border-teal-600 bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300" : "border-zinc-200 dark:border-zinc-700"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
          className="rounded-xl bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700">
          {saved ? "Saved ✓" : "Save Changes"}
        </button>
      </div>
    </>
  );
}
