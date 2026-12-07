"use client";

import { useEffect } from "react";

/**
 * Stops the browser restoring the old scroll position on refresh,
 * so a reload always starts at the top of the page.
 * In-page anchors (e.g. `#jobs`) are left alone.
 */
export function ScrollToTopOnLoad() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return null;
}
