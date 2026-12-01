"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { notifications } from "@/lib/data/mock";

export function Header({ title }: { title?: string }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-200 bg-white/80 px-6 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <div>
        {title && (
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">{title}</h1>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <input
            type="search"
            placeholder="Search patients, appointments..."
            className="w-64 rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">🔍</span>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <span className="text-lg">🔔</span>
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-700 dark:bg-zinc-900">
              <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
                <h3 className="font-semibold text-zinc-900 dark:text-white">Notifications</h3>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((n) => (
                  <Link
                    key={n.id}
                    href={n.link || "#"}
                    onClick={() => setShowNotifications(false)}
                    className={cn(
                      "block border-b border-zinc-100 px-4 py-3 transition hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50",
                      !n.isRead && "bg-teal-50/50 dark:bg-teal-950/20"
                    )}
                  >
                    <p className="text-sm font-medium text-zinc-900 dark:text-white">{n.title}</p>
                    <p className="mt-0.5 text-xs text-zinc-500">{n.message}</p>
                  </Link>
                ))}
              </div>
              <div className="border-t border-zinc-200 p-2 dark:border-zinc-700">
                <button
                  onClick={() => setShowNotifications(false)}
                  className="w-full rounded-lg py-2 text-center text-sm font-medium text-teal-600 hover:bg-teal-50 dark:text-teal-400 dark:hover:bg-teal-950/30"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

        <Link
          href="/appointments"
          className="hidden items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-700 sm:flex"
        >
          <span>+</span> New Appointment
        </Link>
      </div>
    </header>
  );
}
