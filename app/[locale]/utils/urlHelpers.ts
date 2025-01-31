// utils/urlHelpers.ts
import { usePathname, useRouter } from "@/i18n/routing";
import { NextRouter } from "next/router";
import { useCallback } from "react";
import { decodeArrayFromUrl, encodeArrayToUrl } from "./format";
import { useSearchParams } from "next/navigation";

/**
 * Updates URL with encoded array parameters
 * @param strings Array of strings to encode and add to URL
 * @param paramName Name of the URL parameter
 */

export function useUpdateUrlWithArray() {
  const router = useRouter();
  const pathname = usePathname();

  const updateUrl = useCallback(
    (strings: string[], paramName: string = "items") => {
      const encodedValue = encodeArrayToUrl(strings);

      // Create new query object
      const searchParams = new URLSearchParams();
      searchParams.set(paramName, encodedValue);

      // Navigate using next-intl router
      //router.push(pathname + '?' + searchParams.toString());
      router.push({
        pathname: pathname,
        query: Object.fromEntries(searchParams),
      });
    },
    [router, pathname]
  );

  return updateUrl;
}

/**
 * Hook to read and decode array from URL parameters
 * @param paramName Name of the URL parameter
 */
export function useArrayFromUrl(paramName: string = "items"): string[] {
  const searchParams = useSearchParams();

  // If no searchParams or the parameter doesn't exist, return empty array
  if (!searchParams || !searchParams.has(paramName)) {
    return [];
  }

  const encodedValue = searchParams.get(paramName);
  if (!encodedValue) return [];

  return decodeArrayFromUrl(encodedValue);
}
