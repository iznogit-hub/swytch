# Data load, 1 Nov 2026 (branch data/full-load-nov1)
Sources: Izno's loyalties-data workbook and the 31 Oct snapshot. All files are public-safe: no emails, no lead-list status/tier/batch/notes, no internal scores.

## book-bank/book-bank.json (393)
Matches `BookBankBook` in src/lib/library/book-bank.ts: id, title, author, year, source, gutenberg_id, cover_url, epub_url, read_url, text_url, librivox_url, shelf, mood[], pace, tropes[], licence, languages[]. The 62 rights-excluded titles (bank_excluded) are not included.
## book-bank/audio-bank.json (160)
id (joins book id), title, author, librivox_url, librivox_id, language, totaltime, totaltimesecs, zip_url, source.
## directory/directory.json (6,498)
Flat entries: id (slug), name, category (author | festival_organiser | illustrator | publisher | book_club | editor | bookshop | agent), genres[], country, website, contact_form_url, social_links[], source_festival, source_link.
Contents: the 3,193 directory rows (3 do-not-contact rows removed) plus 3,305 public author entries from the Q1–Q3 lead list, deduped by website host and name. Author entries carry only name, website, genre and a public contact form. NOTE: this shape is not `DirectoryAuthor` (authors-sample.json); it needs a loader or adapter.
## places/osm-venues.json (641)
OpenStreetMap bookshops/libraries/venues: id, name, category, city, country, lat, lng, website, wheelchair, osm_type, osm_id. Data © OpenStreetMap contributors, ODbL. Show attribution.
## festivals
Not changed. The repo's 881 rows match the 31 Oct file (in 4 rows the repo has better URLs).
