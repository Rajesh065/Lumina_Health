"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: "🏥" },
  { title: "Patients", href: "/patients", icon: "👥" },
  { title: "Appointments", href: "/appointments", icon: "📅" },
  { title: "Records", href: "/records", icon: "📋" },
  { title: "Medications", href: "/medications", icon: "💊" },
  { title: "AI Advisor", href: "/ai-advisor", icon: "🤖" },
  { title: "Reports", href: "/reports", icon: "📊" },
  { title: "Settings", href: "/settings", icon: "⚙️" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-zinc-200 px-6 dark:border-zinc-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 text-sm font-bold text-white">
            L
          </div>
          <span className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
            Lumina Health
          </span>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                )}
              >
                <span className="text-base">{item.icon}</span>
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
          <Link
            href="/profile"
            className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-sm font-semibold text-white">
              SC
            </div>
            <div className="flex-1 truncate">
              <p className="text-sm font-medium text-zinc-900 dark:text-white">Dr. Sarah Chen</p>
              <p className="text-xs text-zinc-500">Internal Medicine</p>
            </div>
          </Link>
        </div>
      </div>
    </aside>
  );
}
