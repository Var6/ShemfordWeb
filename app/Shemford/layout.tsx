"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ExternalLink, LayoutDashboard, LogOut } from "lucide-react";

import { ADMIN_SECTIONS } from "@/lib/adminNav";

const ITEMS = [
  { title: "Dashboard", path: "/Shemford", icon: LayoutDashboard },
  ...ADMIN_SECTIONS.map(({ title, path, icon }) => ({ title, path, icon })),
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";

  const isActive = (path: string) =>
    path === "/Shemford" ? pathname === path : pathname === path || pathname.startsWith(`${path}/`);

  return (
    <div className="min-h-screen bg-gray-50 lg:flex">
      <aside className="lg:w-64 lg:shrink-0 bg-slate-900 text-slate-200 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Image src="/icon.png" alt="" width={36} height={36} className="rounded-full" />
          <div className="leading-tight">
            <p className="font-semibold text-white">Shemford</p>
            <p className="text-xs text-slate-400">Admin panel</p>
          </div>
        </div>

        <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-y-auto px-3 py-3 lg:flex-1">
          {ITEMS.map(({ title, path, icon: Icon }) => (
            <Link
              key={path}
              href={path}
              prefetch={false}
              aria-current={isActive(path) ? "page" : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(path)
                  ? "bg-orange-500 text-white"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="whitespace-nowrap">{title}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block border-t border-white/10 px-3 py-3 space-y-1">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" /> View website
          </a>
          {/* A plain <a>, never next/link: Link prefetches, and prefetching
              this URL would log the admin out. */}
          <a
            href="/api/logout"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-300 hover:bg-red-500/20 hover:text-red-200"
          >
            <LogOut className="h-4 w-4" /> Log out
          </a>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {children}
        <div className="lg:hidden flex gap-4 border-t bg-white px-4 py-3 text-sm">
          <a href="/" target="_blank" rel="noreferrer" className="text-slate-600">View website</a>
          <a href="/api/logout" className="text-red-600">Log out</a>
        </div>
      </div>
    </div>
  );
}
