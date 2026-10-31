import { describe, expect, it } from "vitest";
import { splitChapters, stripGutenbergBoilerplate } from "./read-text";
import { cleanGenreLabel, matchesGenreFamily, scrubPublic } from "../directory/types";
import { loadAllBookBankBooks } from "./book-bank";
import { loadAllDirectoryAuthors } from "../directory/load";
import { loadVenues } from "../places/load";

describe("book bank text", () => {
  it("strips the gutenberg frame and keeps chapter headings", () => {
    const raw = "*** START OF THE PROJECT GUTENBERG EBOOK X ***\n\nCHAPTER I\n\nThe moor was black and the road ran on without a lamp.\n\nCHAPTER II\n\nA second night brought rain against the glass and the latch.\n\n*** END OF THE PROJECT GUTENBERG EBOOK X ***";
    const chapters = splitChapters(raw);
    expect(stripGutenbergBoilerplate(raw)).not.toMatch(/PROJECT GUTENBERG/);
    expect(chapters.map((chapter) => chapter.title)).toEqual(["CHAPTER I", "CHAPTER II"]);
    expect(chapters[0].text).toContain("moor");
    expect(chapters[1].text).toContain("second night");
  });
});

describe("public catalog", () => {
  it("loads the rights-cleared bank and joins every audio row", async () => {
    const books = await loadAllBookBankBooks();
    expect(books).toHaveLength(393);
    expect(books.filter((book) => book.audio)).toHaveLength(160);
    expect(books.find((book) => book.id === "pg-1661")?.audio?.totaltime).toBeTruthy();
  });

  it("merges house profiles into the directory and never emits an email", async () => {
    const rows = await loadAllDirectoryAuthors();
    expect(rows.length).toBeGreaterThan(6400);
    expect(rows.some((row) => row.penName === "Izno" && row.house)).toBe(true);
    expect(rows.some((row) => row.penName === "AJ Ghost" && row.house)).toBe(true);
    expect(JSON.stringify(rows)).not.toMatch(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    expect(rows.filter((row) => row.category === "author").length).toBeGreaterThan(4000);
  });

  it("normalizes messy genres onto a family", () => {
    expect(cleanGenreLabel("Mystery/Crime (MWA member")).toBe("Mystery/Crime");
    expect(cleanGenreLabel("genre not stated on page)")).toBeNull();
    expect(matchesGenreFamily({ primaryGenre: "Dark Fantasy", genres: ["Grimdark"] }, "fantasy")).toBe(true);
    expect(scrubPublic("write izno@loyalties.space today")).not.toMatch(/@/);
  });

  it("loads the openstreetmap venues", async () => {
    const venues = await loadVenues();
    expect(venues).toHaveLength(641);
    expect(venues.every((venue) => Number.isFinite(venue.lat) && Number.isFinite(venue.lng))).toBe(true);
  });
});
