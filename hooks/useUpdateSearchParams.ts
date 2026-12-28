"use client"

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";


type ParamUpdates = Record<string, string | null>;

export function useUpdateSearchParams() {
  const pathname = usePathname();
  const router = useRouter();
  // isPending stays true until the new page starts to show
  const [isPending, startTransition] = useTransition();

  const updateParams = (updates: ParamUpdates) => {
    const params = new URLSearchParams(window.location.search);

    for (const [key, value] of Object.entries(updates)) {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }

    // Search / filter bodlale result-er shongkhya bodle jay,
    // tai page 1-e fire jai (noile "page 3 of 1"-er moto faka page dekhabe).
    if (!("page" in updates)) {
      params.delete("page");
    }

    const queryString = params.toString();

    startTransition(() => {
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    });
  };

  return { updateParams, isPending };
}
