import { describe, expect, it } from "vitest";
import { buildSpreads } from "./spreads";

const panels = [
  { id: "splash", span: "splash" as const },
  { id: "a", span: "panel" as const },
  { id: "b", span: "panel" as const },
  { id: "c", span: "panel" as const },
];

describe("buildSpreads", () => {
  it("puts one panel on a page when the spread is a single column", () => {
    expect(buildSpreads(panels, 1).map((page) => page.map((item) => item.id))).toEqual([["splash"], ["a"], ["b"], ["c"]]);
  });

  it("pairs panels and gives a splash its own page", () => {
    expect(buildSpreads(panels, 2).map((page) => page.map((item) => item.id))).toEqual([["splash"], ["a", "b"], ["c"]]);
  });
});
