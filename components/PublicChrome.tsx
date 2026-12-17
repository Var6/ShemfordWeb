"use client";

import { usePathname } from "next/navigation";

/** Route prefixes that belong to the admin panel, which has its own shell. */
const ADMIN_ROUTES = ["/admin", "/Shemford"];

/** Renders its children (public navbar, footer) everywhere except the admin panel. */
export default function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";

  if (ADMIN_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`))) {
    return null;
  }

  return <>{children}</>;
}
