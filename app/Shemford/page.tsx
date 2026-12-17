"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

import { ADMIN_SECTIONS } from "@/lib/adminNav";

type Item = { _id?: string; createdAt?: string; [key: string]: unknown };

type Loaded = { items: Item[] } | "error";

/** Best human-readable label for a record from any collection. */
function labelOf(item: Item): string {
  for (const key of ["title", "name", "event", "heading"]) {
    if (typeof item[key] === "string" && item[key]) return item[key] as string;
  }
  return "Untitled";
}

export default function AdminDashboard() {
  const [data, setData] = useState<Record<string, Loaded>>({});

  useEffect(() => {
    ADMIN_SECTIONS.filter((s) => s.api).forEach(async (s) => {
      try {
        const res = await fetch(s.api!, { cache: "no-store" });
        const json = await res.json();

        if (!res.ok || !Array.isArray(json)) throw new Error("bad response");
        setData((d) => ({ ...d, [s.id]: { items: json } }));
      } catch {
        setData((d) => ({ ...d, [s.id]: "error" }));
      }
    });
  }, []);

  const recent = ADMIN_SECTIONS.flatMap((section) => {
    const loaded = data[section.id];

    if (!loaded || loaded === "error") return [];

    return loaded.items
      .filter((item) => item.createdAt)
      .map((item) => ({ section, item, at: new Date(item.createdAt as string).getTime() }));
  })
    .sort((a, b) => b.at - a.at)
    .slice(0, 8);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
      <p className="mt-1 text-sm text-gray-500">
        Choose what you want to update on the school website.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {ADMIN_SECTIONS.map((section) => {
          const Icon = section.icon;
          const loaded = data[section.id];
          let count: string;

          if (!section.api) count = "Edit text";
          else if (!loaded) count = "…";
          else if (loaded === "error") count = "Unavailable";
          else count = `${loaded.items.length} ${section.noun}${loaded.items.length === 1 ? "" : "s"}`;

          return (
            <Link
              key={section.id}
              href={section.path}
              className="group rounded-xl border bg-white p-5 shadow-xs transition hover:border-orange-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <Icon className="h-5 w-5" />
                </span>
                <ArrowRight className="h-4 w-4 text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-orange-500" />
              </div>
              <h2 className="mt-4 font-semibold text-gray-900">{section.title}</h2>
              <p className="mt-0.5 text-sm text-gray-500">{section.description}</p>
              <p className="mt-3 text-sm font-medium text-orange-600">{count}</p>
            </Link>
          );
        })}
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-gray-900">Recently added</h2>
        <div className="mt-3 divide-y rounded-xl border bg-white">
          {recent.length === 0 ? (
            <p className="p-5 text-sm text-gray-500">Nothing added yet.</p>
          ) : (
            recent.map(({ section, item, at }) => (
              <Link
                key={`${section.id}-${item._id}`}
                href={section.path}
                className="flex items-center justify-between gap-4 px-5 py-3 text-sm hover:bg-gray-50"
              >
                <span className="min-w-0 truncate font-medium text-gray-800">{labelOf(item)}</span>
                <span className="shrink-0 text-xs text-gray-500">
                  {section.title} · {new Date(at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </span>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
