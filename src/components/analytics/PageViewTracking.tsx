"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { track } from "@/lib/analytics/track";

/**
 * Sends `virtual_page_view` for every page, the first load included. Next
 * moves between pages without reloading, so the page view GTM sees on load is
 * the only one it would ever see. Query-string changes (filters on
 * /properties) aren't new pages and send nothing. In GTM the Google tag counts
 * the first page of each load and the GA4 page_view tag skips this first
 * event, so each page is counted once (README → GTM and GA4 setup).
 */
export function PageViewTracking() {
  const pathname = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    // Strict Mode runs effects twice in development: one page, one event.
    if (last.current === pathname) return;
    last.current = pathname;
    track("virtual_page_view", { page_path: pathname, page_location: window.location.href });
  }, [pathname]);

  return null;
}
