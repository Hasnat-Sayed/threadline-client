"use client";

import { LoaderCircleIcon } from "lucide-react";
import { useLinkStatus } from "next/link";
import { ReactNode } from "react";

// Use it inside a <Link>. Between the click and the new page it shows a spinner,
// the rest of the time it shows its children.
export function LinkSpinner({ children }: { children: ReactNode }) {
  const { pending } = useLinkStatus();

  if (!pending) return children;

  return (
    <LoaderCircleIcon
      aria-label="Loading"
      className="size-4 shrink-0 animate-spin text-primary"
    />
  );
}
