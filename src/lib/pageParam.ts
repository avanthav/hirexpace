/**
 * The results page kept in the URL as `?page=N` (absent means page 1).
 * Read with `useSyncExternalStore(subscribePage, readPageSearch, readPageSearchOnServer)`,
 * so the route stays prerendered and Back/Forward update the list.
 */

const listeners = new Set<() => void>();

export function subscribePage(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

export const readPageSearch = () => window.location.search;
export const readPageSearchOnServer = () => "";

/** Page number from a query string; 1 when missing or invalid. */
export function parsePage(search: string): number {
  const page = Math.floor(Number(new URLSearchParams(search).get("page")));
  return page > 1 ? page : 1;
}

/** Writes `?page=` (push adds a history entry; replace does not) and notifies readers. */
export function writePage(page: number, mode: "push" | "replace") {
  const url = new URL(window.location.href);
  if (page <= 1) url.searchParams.delete("page");
  else url.searchParams.set("page", String(page));
  if (url.href === window.location.href) return;
  if (mode === "push") window.history.pushState(null, "", url);
  else window.history.replaceState(null, "", url);
  listeners.forEach((listener) => listener());
}
