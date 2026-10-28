export interface SpreadItem {
  id: string;
  span: "panel" | "splash";
}

/** Group comic panels into pages. Mobile is one panel. Desktop pairs panels; a splash takes the page. */
export function buildSpreads<T extends SpreadItem>(items: readonly T[], columns: number): T[][] {
  const cols = columns > 1 ? 2 : 1;
  const pages: T[][] = [];
  let current: T[] = [];
  let used = 0;
  for (const item of items) {
    const width = cols === 1 || item.span === "splash" ? cols : 1;
    if (current.length > 0 && used + width > cols) {
      pages.push(current);
      current = [];
      used = 0;
    }
    current.push(item);
    used += width;
    if (used >= cols) {
      pages.push(current);
      current = [];
      used = 0;
    }
  }
  if (current.length) pages.push(current);
  return pages;
}
