import linkerData from "@/data/linker/syndicates-sample.json";

/** Public pen-name separation. AJ Ghost and Izno never share a view. */

export type PenHouse = "aj" | "izno";

export function penHouse(name: string): PenHouse | null {
  const aj = /aj\s*ghost/i.test(name);
  const iz = /\bizno\b/i.test(name);
  if (aj && !iz) return "aj";
  if (iz && !aj) return "izno";
  return null;
}

export function textNamesBothHouses(value: string): boolean {
  return /aj\s*ghost/i.test(value) && /\bizno\b/i.test(value);
}

export type HouseTag = PenHouse | "both" | null;

/** When both houses would render, keep one. A row that names both is dropped. */
export function keepOneHouse<T>(items: T[], tag: (item: T) => HouseTag, prefer: PenHouse = "izno"): T[] {
  const visible = items.filter((item) => tag(item) !== "both");
  const hasAj = visible.some((item) => tag(item) === "aj");
  const hasIz = visible.some((item) => tag(item) === "izno");
  if (!hasAj || !hasIz) return visible;
  const drop: PenHouse = prefer === "izno" ? "aj" : "izno";
  return visible.filter((item) => tag(item) !== drop);
}

export function preferredHouse(query?: string): PenHouse {
  const text = query ?? "";
  const aj = /aj\s*ghost/i.test(text);
  const iz = /\bizno\b/i.test(text);
  if (aj && !iz) return "aj";
  return "izno";
}

export function namesAjGhost(value: string): boolean {
  return /aj\s*ghost/i.test(value);
}

export function namesIzno(value: string): boolean {
  return /\bizno\b/i.test(value);
}

export function separateByPenName<T extends { penName: string }>(rows: T[], query?: string): T[] {
  return keepOneHouse(rows, (row) => penHouse(row.penName), preferredHouse(query));
}

/** Store routes whose roster names AJ Ghost and not Izno. The shell hides the other house. */
export function pathHidesIzno(path: string): boolean {
  if (/aj-ghost/i.test(path)) return true;
  const match = path.match(/^\/linker\/store\/([^/]+)\/?$/);
  if (!match) return false;
  const store = linkerData.syndicates.find((row) => row.slug === match[1]);
  if (!store) return false;
  const names = store.authors.map((author) => author.penName).join(" ");
  return namesAjGhost(names) && !namesIzno(names);
}
