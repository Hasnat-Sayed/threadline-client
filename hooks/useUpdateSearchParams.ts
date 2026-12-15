"use client"

import { usePathname, useRouter } from "next/navigation";

// key: URL-er param name (jemon "searchTerm", "tags")
// value: string thakle set hobe, null/"" hole URL theke muche jabe
type ParamUpdates = Record<string, string | null>;

/**
 * Custom hook: URL-er query params update korar ekta reusable function dey.
 *
 * Kaj:
 *  1. URL-e ager je params ache (searchTerm, tags, sortBy...) segulo rakhe
 *  2. Shudhu je key gulo bola hoyeche segulo bodlay / muche fele
 *  3. router.replace() diye notun URL-e jay -> server notun data ane
 */
export function useUpdateSearchParams() {
  const pathname = usePathname();
  const router = useRouter();

  const updateParams = (updates: ParamUpdates) => {
    // window.location.search = ei muhurter ashol URL query (jemon "?searchTerm=next&tags=react").
    // Debounce-er 500ms por eta chole, tai render-er somoy dhora purono copy na niye
    // ekdom latest URL theke shuru kori.
    const params = new URLSearchParams(window.location.search);

    for (const [key, value] of Object.entries(updates)) {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }

    const queryString = params.toString();

    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false, // filter badlale page uporer dike lafiye jabe na
    });
  };

  return { updateParams };
}
