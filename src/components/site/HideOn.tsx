"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Renders children everywhere except on the given paths. */
export function HideOn({ paths, children }: { paths: string[]; children: ReactNode }) {
  const pathname = usePathname() || "/";
  if (paths.includes(pathname)) return null;
  return <>{children}</>;
}
