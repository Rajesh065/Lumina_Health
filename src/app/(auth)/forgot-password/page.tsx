"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-950">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white">
              F
            </div>
            <span className="text-xl font-bold">FinAI</span>
          </Link>
          <h1 className="mt-6 text-2xl font-bold">Reset password</h1>
          <p className="mt-1 text-sm text-zinc-500">We&apos;ll send you a reset link</p>
        </div>

        {sent ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center dark:border-emerald-900 dark:bg-emerald-950/30">
            <p className="font-medium text-emerald-800 dark:text-emerald-300">Check your email</p>
            <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-400">
              If an account exists, a reset link has been sent.
            </p>
            <Link href="/login" className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline">
              Back to sign in
            </Link>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Email</label>
                <input type="email" required className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white" />
              </div>
              <button type="submit" className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                Send reset link
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
