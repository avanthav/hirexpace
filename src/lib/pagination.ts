export type PageItem = number | "ellipsis";

/**
 * Page numbers to show in a pagination bar, with ellipses for gaps.
 * Always shows the first and last page and the pages next to the current one.
 *   (1, 65)  -> [1, 2, 3, "ellipsis", 65]
 *   (10, 65) -> [1, "ellipsis", 9, 10, 11, "ellipsis", 65]
 *   (4, 6)   -> [1, 2, 3, 4, 5, 6]
 */
export function getPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  // Keep three numbered pages in the window near either end.
  const start = Math.max(2, Math.min(current - 1, total - 3));
  const end = Math.min(total - 1, Math.max(current + 1, 3));

  const items: PageItem[] = [1];
  // A gap of exactly one page shows that page instead of an ellipsis.
  if (start === 3) items.push(2);
  else if (start > 3) items.push("ellipsis");
  for (let page = start; page <= end; page++) items.push(page);
  if (end === total - 2) items.push(total - 1);
  else if (end < total - 2) items.push("ellipsis");
  items.push(total);
  return items;
}
