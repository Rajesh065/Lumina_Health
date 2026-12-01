import { Header } from "@/components/layout/Header";
import { currentUser } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default function ProfilePage() {
  return (
    <>
      <Header title="Profile" />
      <div className="p-6 max-w-2xl space-y-6">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-xl font-bold text-white">SC</div>
            <div>
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">{currentUser.name}</h2>
              <p className="text-sm text-zinc-500">{currentUser.email}</p>
              <p className="mt-1 text-xs text-zinc-400">{currentUser.specialty} • Member since {formatDate(currentUser.createdAt)}</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 font-semibold">Role & Access</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-zinc-500">Role</dt><dd className="font-medium capitalize">{currentUser.role}</dd></div>
            <div className="flex justify-between"><dt className="text-zinc-500">Specialty</dt><dd className="font-medium">{currentUser.specialty}</dd></div>
            <div className="flex justify-between"><dt className="text-zinc-500">User ID</dt><dd className="font-mono text-xs">{currentUser.id}</dd></div>
          </dl>
        </div>
        <Link href="/settings" className="inline-block rounded-xl border border-zinc-200 px-5 py-2.5 text-sm font-medium transition hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
          Edit Preferences →
        </Link>
      </div>
    </>
  );
}
